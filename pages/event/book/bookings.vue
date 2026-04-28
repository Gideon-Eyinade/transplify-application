<template>
  <div class="bookings-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">My Bookings</h1>
        <p class="page-subtitle">All your trip bookings in one place</p>
      </div>
      <NuxtLink to="/event/book" class="book-btn">
        <!--
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7-7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>

        Book a Seat
        -->
      </NuxtLink>
    </div>

    <!-- Summary pills -->
    <div v-if="!isLoading && bookings.length" class="summary-bar">
      <div class="pill">
        <span class="pill-val">{{ bookings.length }}</span>
        <span class="pill-label">Total</span>
      </div>
      <div class="pill pill-paid">
        <span class="pill-val">{{ paidCount }}</span>
        <span class="pill-label">Paid</span>
      </div>
      <div class="pill pill-pending">
        <span class="pill-val">{{ pendingCount }}</span>
        <span class="pill-label">Pending</span>
      </div>
      <div class="pill">
        <span class="pill-val">{{ formatAmount(totalSpent) }}</span>
        <span class="pill-label">Total Spent</span>
      </div>
    </div>

    <!-- Filter -->
    <div v-if="!isLoading && bookings.length" class="filter-row">
      <button
        v-for="f in filters"
        :key="f.value"
        class="filter-chip"
        :class="{ active: activeFilter === f.value }"
        @click="activeFilter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading your bookings...</p>
    </div>

    <!-- Empty -->
    <div v-else-if="!bookings.length" class="empty-card">
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        style="color: #ddd; margin-bottom: 14px"
      >
        <path
          d="M4 17l2 2 4-4M4 7l2 2 4-4M14 6h7M14 12h7M14 18h7"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <h3 class="empty-title">No bookings yet</h3>
      <p class="empty-desc">
        Your booked trips will appear here once you book a seat.
      </p>
      <NuxtLink to="/event/book" class="book-link-btn">Book a Seat</NuxtLink>
    </div>

    <!-- No filter match -->
    <div v-else-if="filtered.length === 0" class="empty-card">
      <p class="empty-desc">No {{ activeFilter }} bookings found.</p>
    </div>

    <!-- Booking cards -->
    <div v-else class="cards-list">
      <div v-for="b in filtered" :key="b.id" class="booking-card">
        <div class="card-top">
          <div class="bus-info">
            <div class="bus-icon-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8 6v6M16 6v6M2 12h20M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2zM6 18v2M18 18v2"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div>
              <p class="bus-name">{{ b.bus_name }}</p>
              <p class="session-key">{{ b.session_key }}</p>
            </div>
          </div>
          <span class="status-badge" :class="`status-${b.payment_status}`">
            {{ b.payment_status }}
          </span>
        </div>

        <div class="card-divider"></div>

        <div class="card-body">
          <div class="detail-row">
            <span class="detail-label">Trip Date</span>
            <span class="detail-value">{{
              formatDate(b.week_date?.split(",")[0])
            }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Seat</span>
            <span class="detail-value seat-val">Seat {{ b.seat_number }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Amount</span>
            <span class="detail-value amount-val">{{
              formatAmount(b.amount)
            }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Booked</span>
            <span class="detail-value text-muted">{{
              formatDateTime(b.created_at)
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

interface Booking {
  id: string;
  seat_number: number;
  payment_status: string;
  amount: number;
  created_at: string;
  paystack_reference: string;
  session_key: string;
  week_date: string;
  bus_name: string;
}

const memberId = ref("");
const bookings = ref<Booking[]>([]);
const isLoading = ref(true);
const activeFilter = ref("all");

const filters = [
  { label: "All", value: "all" },
  { label: "Paid", value: "paid" },
  { label: "Pending", value: "pending" },
];

const filtered = computed(() => {
  if (activeFilter.value === "all") return bookings.value;
  return bookings.value.filter((b) => b.payment_status === activeFilter.value);
});

const paidCount = computed(
  () => bookings.value.filter((b) => b.payment_status === "paid").length,
);
const pendingCount = computed(
  () => bookings.value.filter((b) => b.payment_status === "pending").length,
);
const totalSpent = computed(() =>
  bookings.value
    .filter((b) => b.payment_status === "paid")
    .reduce((s, b) => s + (Number(b.amount) || 0), 0),
);

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");

const formatDate = (d?: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (!stored) return navigateTo("/event/book/login");
    memberId.value = JSON.parse(stored).id;
    bookings.value = (await $fetch(
      `/api/event/book/member/bookings?memberId=${memberId.value}`,
    )) as Booking[];
  } catch {
    //
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.bookings-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 14px;
  color: #888;
  margin: 0;
}

.book-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: #113768;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;
  white-space: nowrap;
}

.book-btn:hover {
  background: #ef9137;
}

/* Summary */
.summary-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.pill {
  background: #fff;
  border-radius: 12px;
  padding: 12px 18px;
  box-shadow: 0 2px 8px rgba(17, 55, 104, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
  flex: 1;
}

.pill-val {
  font-family: "Lexend", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #113768;
}

.pill-label {
  font-size: 11px;
  color: #aaa;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-top: 2px;
}

.pill-paid .pill-val {
  color: #1a8c40;
}
.pill-pending .pill-val {
  color: #b07c00;
}

/* Filter */
.filter-row {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.filter-chip {
  padding: 7px 16px;
  border-radius: 20px;
  border: 1.5px solid #e0e0e0;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  color: #777;
  cursor: pointer;
  transition: all 0.15s;
  font-family: "Lato", sans-serif;
}

.filter-chip:hover {
  border-color: #113768;
  color: #113768;
}
.filter-chip.active {
  background: #113768;
  color: #fff;
  border-color: #113768;
}

/* Cards */
.cards-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.booking-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.08);
  overflow: hidden;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  gap: 12px;
}

.bus-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bus-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #e8f0fb;
  color: #113768;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bus-name {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 2px;
}

.session-key {
  font-size: 11px;
  font-weight: 700;
  color: #b06000;
  background: #fdf2e3;
  display: inline-block;
  padding: 2px 8px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  margin: 0;
  font-family: "Lexend", sans-serif;
}

.status-badge {
  display: inline-block;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
  flex-shrink: 0;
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

.card-divider {
  height: 1px;
  background: #f0f0f0;
}

.card-body {
  padding: 14px 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 20px;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.detail-label {
  font-size: 10px;
  font-weight: 700;
  color: #bbb;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.seat-val {
  font-family: "Lexend", sans-serif;
  color: #ef9137;
  font-size: 15px;
}

.amount-val {
  color: #1a8c40;
}

.text-muted {
  color: #aaa;
  font-weight: 400;
  font-size: 12px;
}

/* Loading */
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

/* Empty */
.empty-card {
  background: #fff;
  border-radius: 16px;
  padding: 60px 24px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-title {
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.empty-desc {
  font-size: 14px;
  color: #888;
  margin: 0 0 20px;
}

.book-link-btn {
  display: inline-block;
  padding: 11px 24px;
  background: #113768;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  transition: background 0.2s;
}

.book-link-btn:hover {
  background: #ef9137;
}

@media (max-width: 480px) {
  .bookings-page {
    padding: 20px 16px;
  }
  .card-body {
    grid-template-columns: 1fr;
  }
  .summary-bar {
    gap: 8px;
  }
  .pill {
    min-width: calc(50% - 8px);
  }
}
</style>
