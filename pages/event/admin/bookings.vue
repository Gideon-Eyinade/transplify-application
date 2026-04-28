<template>
  <div class="bookings-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Bookings</h1>
        <p class="page-subtitle">Manage all bookings for your bus sessions</p>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="toast.show" class="toast" :class="`toast-${toast.type}`">
      {{ toast.message }}
    </div>

    <!-- Summary Bar -->
    <div class="summary-bar" v-if="!isLoading">
      <div class="summary-item">
        <span class="summary-label">Total Bookings</span>
        <span class="summary-value">{{ filteredBookings.length }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Paid</span>
        <span class="summary-value summary-paid">{{ paidCount }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Pending</span>
        <span class="summary-value summary-pending">{{ pendingCount }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Total Amount Received</span>
        <span class="summary-value">{{ formatCurrency(totalRevenue) }}</span>
      </div>
    </div>

    <div class="table-card">
      <!-- Filter Row -->
      <div class="filter-row">
        <input
          v-model="keyFilter"
          type="text"
          class="filter-input"
          placeholder="Filter by Event Key (e.g. BUS-A4X9)"
          @keyup.enter="loadBookings(adminData!.id)"
          @input="keyFilter = keyFilter.toUpperCase()"
        />
        <select v-model="filter" class="filter-select">
          <option value="all">All Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        <button
          class="filter-apply-btn"
          @click="loadBookings(adminData!.id)"
          :disabled="isLoading"
        >
          Apply
        </button>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading bookings...</p>
      </div>

      <!-- Error -->
      <div v-else-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

      <!-- Empty -->
      <div v-else-if="filteredBookings.length === 0" class="empty-state">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style="color: #ddd; margin-bottom: 12px"
        >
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
        <p>
          No bookings found{{
            filter !== "all" ? ` with status "${filter}"` : ""
          }}.
        </p>
      </div>

      <!-- Table -->
      <div v-else class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Event Key</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Seat</th>
              <th>Status</th>
              <th>Time Booked</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="booking in filteredBookings" :key="booking.id">
              <td>
                <span class="key-badge">{{ booking.session_key }}</span>
              </td>
              <td class="td-name">{{ booking.user_name }}</td>
              <td>{{ booking.user_phone }}</td>
              <td class="td-email">{{ booking.user_email || "—" }}</td>
              <td>
                <span class="seat-badge">Seat {{ booking.seat_number }}</span>
              </td>
              <td>
                <span
                  class="status-badge"
                  :class="`status-${booking.payment_status}`"
                >
                  {{ booking.payment_status }}
                </span>
              </td>
              <td class="td-time">{{ formatTime(booking.created_at) }}</td>
              <td>
                <button
                  v-if="booking.payment_status === 'pending'"
                  class="mark-paid-btn"
                  @click="markAsPaid(booking)"
                  :disabled="booking._marking"
                >
                  {{ booking._marking ? "Marking..." : "Mark as Paid" }}
                </button>
                <span v-else class="no-action">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-admin", middleware: "event-admin" });

interface Booking {
  id: string;
  session_id: string;
  session_key: string;
  user_name: string;
  user_phone: string;
  user_email: string;
  seat_number: number;
  payment_status: string;
  created_at: string;
  amount: number;
  _marking?: boolean;
}

const adminData = ref<{
  id: string;
  name: string;
  email: string;
  bus_id: string;
  role: string;
} | null>(null);
const bookings = ref<Booking[]>([]);
const filter = ref("all");
const keyFilter = ref("");
const isLoading = ref(true);
const errorMsg = ref("");
const toast = reactive({ show: false, message: "", type: "success" });

const showToast = (message: string, type: "success" | "error" = "success") => {
  toast.message = message;
  toast.type = type;
  toast.show = true;
  setTimeout(() => {
    toast.show = false;
  }, 3500);
};

const filteredBookings = computed(() => {
  if (filter.value === "all") return bookings.value;
  return bookings.value.filter((b) => b.payment_status === filter.value);
});

const paidCount = computed(
  () => bookings.value.filter((b) => b.payment_status === "paid").length,
);
const pendingCount = computed(
  () => bookings.value.filter((b) => b.payment_status === "pending").length,
);
const totalRevenue = computed(() =>
  bookings.value
    .filter((b) => b.payment_status === "paid")
    .reduce((sum, b) => sum + (b.amount || 0), 0),
);

const formatCurrency = (amount: number) => "₦" + amount.toLocaleString("en-NG");

const formatTime = (dateStr: string) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const loadBookings = async (adminId: string) => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const params = new URLSearchParams({ adminId });
    if (keyFilter.value.trim())
      params.set("session_key", keyFilter.value.trim());
    const data: any = await $fetch(
      `/api/event/admin/bookings?${params.toString()}`,
    );
    bookings.value = (data ?? []).map((b: Booking) => ({
      ...b,
      _marking: false,
    }));
  } catch (err: any) {
    errorMsg.value =
      err?.data?.statusMessage ||
      err?.data?.message ||
      "Failed to load bookings.";
  } finally {
    isLoading.value = false;
  }
};

const markAsPaid = async (booking: Booking) => {
  booking._marking = true;
  try {
    await $fetch("/api/event/admin/bookings/mark-paid", {
      method: "POST",
      body: { booking_id: booking.id, adminId: adminData.value?.id },
    });
    booking.payment_status = "paid";
    showToast(`Booking for ${booking.user_name} marked as paid.`);
  } catch (err: any) {
    showToast(err?.data?.message || "Failed to update booking.", "error");
  } finally {
    booking._marking = false;
  }
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) {
      adminData.value = JSON.parse(stored);
      loadBookings(adminData.value!.id);
    }
  } catch {
    errorMsg.value = "Session error.";
    isLoading.value = false;
  }
});
</script>

<style scoped>
.bookings-page {
  font-family: "Lato", sans-serif;
}

.page-header {
  margin-bottom: 20px;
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

/* Toast */
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  animation: slideIn 0.3s ease;
  max-width: 320px;
}

.toast-success {
  background: #e8f8ee;
  color: #1a8c40;
  border: 1px solid #b2dfc0;
}

.toast-error {
  background: #fff0f0;
  color: #cc2222;
  border: 1px solid #fcc;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Summary Bar */
.summary-bar {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.summary-item {
  background: #fff;
  border-radius: 12px;
  padding: 14px 20px;
  box-shadow: 0 2px 8px rgba(17, 55, 104, 0.06);
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 130px;
}

.summary-label {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.summary-value {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
}

.summary-paid {
  color: #1a8c40;
}
.summary-pending {
  color: #b07c00;
}

/* Table Card */
.table-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
  overflow: hidden;
}

.filter-row {
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-input {
  width: 220px;
  flex: none;
  padding: 9px 14px;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  font-family: "Lato", sans-serif;
  outline: none;
  transition: border-color 0.2s;
}
.filter-input:focus {
  border-color: #113768;
}

.filter-select {
  padding: 9px 14px;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  font-family: "Lato", sans-serif;
  background: #fff;
  outline: none;
  cursor: pointer;
}
.filter-select:focus {
  border-color: #113768;
}

.filter-apply-btn {
  padding: 9px 18px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}
.filter-apply-btn:hover:not(:disabled) {
  background: #ef9137;
}
.filter-apply-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.key-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #fdf2e3;
  color: #b06000;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  font-family: "Lexend", sans-serif;
  letter-spacing: 1px;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  text-align: left;
  padding: 12px 16px;
  font-size: 11px;
  font-weight: 700;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  white-space: nowrap;
}

.data-table td {
  padding: 13px 16px;
  font-size: 14px;
  color: #444;
  border-bottom: 1px solid #f7f7f7;
}

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.data-table tbody tr:hover td {
  background: #fdf9f3;
}

.td-name {
  font-weight: 600;
  color: #222;
  white-space: nowrap;
}

.td-email {
  color: #888;
  font-size: 13px;
}

.td-time {
  color: #aaa;
  font-size: 12px;
  white-space: nowrap;
}

.seat-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #e8f0fb;
  color: #113768;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.status-paid {
  background: #e8f8ee;
  color: #1a8c40;
}

.status-pending {
  background: #fff8e6;
  color: #b07c00;
}

.status-failed {
  background: #fff0f0;
  color: #cc2222;
}

.mark-paid-btn {
  padding: 6px 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}

.mark-paid-btn:hover:not(:disabled) {
  background: #ef9137;
}

.mark-paid-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.no-action {
  color: #ddd;
}

/* States */
.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: #888;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 12px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error-banner {
  background: #fff0f0;
  color: #cc2222;
  padding: 14px 20px;
  font-size: 14px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #ccc;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-state p {
  margin: 0;
  color: #aaa;
}

/* Responsive */
@media screen and (max-width: 600px) {
  .summary-bar {
    gap: 10px;
  }

  .summary-item {
    min-width: calc(50% - 10px);
    flex: 1;
  }
}
</style>
