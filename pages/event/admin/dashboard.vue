<template>
  <div class="dashboard-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <!--
        <p class="page-subtitle">Welcome back, {{ adminData?.name || "Admin" }}</p>
        -->
      </div>
      <button class="action-btn" @click="navigateTo('/event/admin/session')">
        + Generate New Event
      </button>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading dashboard...</p>
    </div>

    <div v-else-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

    <template v-else>
      <!-- Stat Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon--blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <rect
                x="9"
                y="3"
                width="6"
                height="4"
                rx="1"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Total Bookings</p>
            <p class="stat-value">{{ stats.totalBookings }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon--orange">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="10"
                r="3"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M6 21v-1a6 6 0 0112 0v1"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Seats Filled</p>
            <p class="stat-value">{{ stats.seatsFilled }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon--green">
            <span class="naira-icon">₦</span>
          </div>
          <div class="stat-info">
            <p class="stat-label">Amount Paid</p>
            <p class="stat-value">
              {{ (stats.revenue || 0).toLocaleString("en-NG") }}
            </p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon--purple">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="2"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M12 8v8M8 12h8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Seats Remaining</p>
            <p class="stat-value">{{ stats.seatsRemaining }}</p>
          </div>
        </div>
      </div>

      <!-- Charts -->
      <div class="charts-grid">
        <!-- Revenue by Event (Bar) -->
        <div class="chart-card">
          <h2 class="chart-title">Amount Paid by Event</h2>
          <div class="chart-wrap">
            <canvas ref="revenueChartEl"></canvas>
          </div>
          <div v-if="!stats.revenueBySession?.length" class="chart-empty">
            No data yet.
          </div>
        </div>

        <!-- Bookings per Event (Stacked Bar) -->
        <div class="chart-card">
          <h2 class="chart-title">Seats per Event</h2>
          <div class="chart-wrap">
            <canvas ref="bookingsChartEl"></canvas>
          </div>
          <div v-if="!stats.bookingsBySession?.length" class="chart-empty">
            No data yet.
          </div>
        </div>

        <!-- Payment Status Donut -->
        <div class="chart-card chart-card--small">
          <h2 class="chart-title">Payment Status</h2>
          <div class="chart-wrap chart-wrap--donut">
            <canvas ref="statusChartEl"></canvas>
          </div>
          <div class="donut-legend">
            <div class="legend-item">
              <span class="legend-dot" style="background: #1a8c40"></span>
              Paid <strong>{{ stats.statusBreakdown?.paid ?? 0 }}</strong>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: #b07c00"></span>
              Pending <strong>{{ stats.statusBreakdown?.pending ?? 0 }}</strong>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: #cc2222"></span>
              Failed <strong>{{ stats.statusBreakdown?.failed ?? 0 }}</strong>
            </div>
          </div>
          <div v-if="totalStatusCount === 0" class="chart-empty">
            No data yet.
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-admin", middleware: "event-admin" });

useHead({
  script: [
    {
      src: "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js",
      defer: true,
    },
  ],
});

interface AdminData {
  id: string;
  name: string;
  email: string;
  bus_id: string;
  role: string;
}

interface DashboardStats {
  totalBookings: number;
  seatsFilled: number;
  revenue: number;
  seatsRemaining: number;
  revenueBySession: { key: string; revenue: number }[];
  bookingsBySession: {
    key: string;
    paid: number;
    pending: number;
    available: number;
  }[];
  statusBreakdown: { paid: number; pending: number; failed: number };
}

const adminData = ref<AdminData | null>(null);
const isLoading = ref(true);
const errorMsg = ref("");

const stats = ref<DashboardStats>({
  totalBookings: 0,
  seatsFilled: 0,
  revenue: 0,
  seatsRemaining: 0,
  revenueBySession: [],
  bookingsBySession: [],
  statusBreakdown: { paid: 0, pending: 0, failed: 0 },
});

const revenueChartEl = ref<HTMLCanvasElement | null>(null);
const bookingsChartEl = ref<HTMLCanvasElement | null>(null);
const statusChartEl = ref<HTMLCanvasElement | null>(null);

let revenueChart: any = null;
let bookingsChart: any = null;
let statusChart: any = null;

const totalStatusCount = computed(
  () =>
    (stats.value.statusBreakdown?.paid ?? 0) +
    (stats.value.statusBreakdown?.pending ?? 0) +
    (stats.value.statusBreakdown?.failed ?? 0),
);

const waitForChartJs = (): Promise<void> => {
  return new Promise((resolve) => {
    const check = () => {
      if ((window as any).Chart) resolve();
      else setTimeout(check, 100);
    };
    check();
  });
};

const destroyCharts = () => {
  revenueChart?.destroy();
  bookingsChart?.destroy();
  statusChart?.destroy();
  revenueChart = null;
  bookingsChart = null;
  statusChart = null;
};

const renderCharts = async () => {
  await waitForChartJs();
  const Chart = (window as any).Chart;

  destroyCharts();

  const labels = stats.value.revenueBySession.map((s) => s.key);

  // Revenue bar chart
  if (revenueChartEl.value && stats.value.revenueBySession.length) {
    revenueChart = new Chart(revenueChartEl.value, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Amount Paid (₦)",
            data: stats.value.revenueBySession.map((s) => s.revenue),
            backgroundColor: "#113768cc",
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: any) => " ₦" + ctx.raw.toLocaleString("en-NG"),
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (v: any) => "₦" + Number(v).toLocaleString("en-NG"),
              font: { size: 11 },
            },
            grid: { color: "#f0f0f0" },
          },
          x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        },
      },
    });
  }

  // Stacked bookings chart
  if (bookingsChartEl.value && stats.value.bookingsBySession.length) {
    const bLabels = stats.value.bookingsBySession.map((s) => s.key);
    bookingsChart = new Chart(bookingsChartEl.value, {
      type: "bar",
      data: {
        labels: bLabels,
        datasets: [
          {
            label: "Paid",
            data: stats.value.bookingsBySession.map((s) => s.paid),
            backgroundColor: "#1a8c40cc",
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: "Pending",
            data: stats.value.bookingsBySession.map((s) => s.pending),
            backgroundColor: "#ef9137cc",
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: "Available",
            data: stats.value.bookingsBySession.map((s) => s.available),
            backgroundColor: "#e0e6f0",
            borderRadius: 4,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { font: { size: 11 }, boxWidth: 12, padding: 16 },
          },
        },
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: { font: { size: 12 } },
          },
          y: {
            stacked: true,
            beginAtZero: true,
            grid: { color: "#f0f0f0" },
            ticks: { font: { size: 11 } },
          },
        },
      },
    });
  }

  // Donut status chart
  if (statusChartEl.value && totalStatusCount.value > 0) {
    const { paid, pending, failed } = stats.value.statusBreakdown;
    statusChart = new Chart(statusChartEl.value, {
      type: "doughnut",
      data: {
        labels: ["Paid", "Pending", "Failed"],
        datasets: [
          {
            data: [paid, pending, failed],
            backgroundColor: ["#1a8c40", "#b07c00", "#cc2222"],
            borderWidth: 2,
            borderColor: "#fff",
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "68%",
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: any) => ` ${ctx.label}: ${ctx.raw}`,
            },
          },
        },
      },
    });
  }
};

const loadDashboard = async (adminId: string) => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const data: any = await $fetch(
      `/api/event/admin/dashboard?adminId=${adminId}`,
    );
    stats.value = {
      totalBookings: data.totalBookings ?? 0,
      seatsFilled: data.seatsFilled ?? 0,
      revenue: data.revenue ?? 0,
      seatsRemaining: data.seatsRemaining ?? 0,
      revenueBySession: data.revenueBySession ?? [],
      bookingsBySession: data.bookingsBySession ?? [],
      statusBreakdown: data.statusBreakdown ?? {
        paid: 0,
        pending: 0,
        failed: 0,
      },
    };
  } catch (err: any) {
    errorMsg.value =
      err?.data?.statusMessage || "Failed to load dashboard data.";
  } finally {
    isLoading.value = false;
    await nextTick();
    renderCharts();
  }
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) {
      adminData.value = JSON.parse(stored);
      loadDashboard(adminData.value!.id);
    }
  } catch {
    errorMsg.value = "Session error. Please log in again.";
    isLoading.value = false;
  }
});

onUnmounted(() => {
  destroyCharts();
});
</script>

<style scoped>
.dashboard-page {
  font-family: "Lato", sans-serif;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 28px;
  gap: 16px;
  flex-wrap: wrap;
}
.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}
.page-subtitle {
  font-size: 14px;
  color: #777;
  margin: 0;
}

.action-btn {
  background: #113768;
  color: #fff;
  border: none;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
}
.action-btn:hover {
  background: #ef9137;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}
.stat-card {
  background: #fff;
  border-radius: 14px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
}
.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-icon--blue {
  background: #e8f0fb;
  color: #113768;
}
.stat-icon--orange {
  background: #fef3e6;
  color: #ef9137;
}
.stat-icon--green {
  background: #e8f8ee;
  color: #28a745;
}
.stat-icon--purple {
  background: #f0ecfb;
  color: #6f42c1;
}
.stat-label {
  font-size: 12px;
  color: #888;
  margin: 0 0 4px;
  font-weight: 500;
}
.stat-value {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}
.naira-icon {
  font-size: 22px;
  font-weight: 700;
  color: currentColor;
  line-height: 1;
}

/* Charts */
.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 20px;
}

.chart-card {
  background: #fff;
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
}

.chart-card--small {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}

.chart-title {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 20px;
}

.chart-card--small .chart-title {
  margin-bottom: 0;
  flex-shrink: 0;
  min-width: 140px;
}

.chart-wrap {
  position: relative;
  height: 240px;
}

.chart-wrap--donut {
  width: 180px;
  height: 180px;
  flex-shrink: 0;
}

.chart-card--small .chart-wrap--donut {
  margin: 0;
}

.chart-empty {
  text-align: center;
  color: #bbb;
  font-size: 13px;
  padding: 40px 0;
}

/* Donut legend */
.donut-legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #555;
}
.legend-item strong {
  color: #222;
  margin-left: 4px;
}
.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  flex-shrink: 0;
}

/* Loading / Error */
.loading-state {
  text-align: center;
  padding: 80px 20px;
  color: #888;
}
.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 16px;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.error-banner {
  background: #fff0f0;
  color: #cc2222;
  border-radius: 10px;
  padding: 14px 18px;
  font-size: 14px;
  margin-bottom: 20px;
}

@media screen and (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .charts-grid {
    grid-template-columns: 1fr;
  }
  .chart-card--small {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
}
@media screen and (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .stat-card {
    padding: 16px 12px;
    gap: 10px;
  }
  .stat-value {
    font-size: 20px;
  }
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .action-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
