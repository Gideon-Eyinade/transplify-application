<template>
  <div class="status-page">
    <!-- Header -->
    <header class="page-header">
      <NuxtLink to="/event/book" class="back-link">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        Back to Booking
      </NuxtLink>
      <div class="header-brand">
        <span class="header-title">Transplify </span>
      </div>
    </header>

    <div class="page-content">
      <div class="search-card">
        <h1 class="page-title">Check Your Booking</h1>
        <p class="page-subtitle">
          Enter your email or phone number to find your booking.
        </p>

        <div class="form-group">
          <label class="form-label">Email or Phone Number</label>
          <input
            v-model="searchQuery"
            type="text"
            class="form-input"
            placeholder="08012345678 or you@email.com"
            @keyup.enter="findBooking"
          />
        </div>

        <p v-if="searchError" class="error-msg">{{ searchError }}</p>

        <button
          class="primary-btn"
          @click="findBooking"
          :disabled="isSearching"
        >
          {{ isSearching ? "Searching..." : "Find My Booking" }}
        </button>
      </div>

      <!-- Loading -->
      <div v-if="isSearching" class="loading-state">
        <div class="spinner"></div>
        <p>Searching for your booking...</p>
      </div>

      <!-- Results -->
      <div v-if="hasSearched && !isSearching">
        <div v-if="bookings.length === 0" class="not-found-card">
          <div class="not-found-icon">🔍</div>
          <h3 class="not-found-title">No Booking Found</h3>
          <p class="not-found-desc">
            We couldn't find any booking for <strong>{{ searchQuery }}</strong
            >.
          </p>
          <p class="not-found-hint">
            Double-check your email or phone number, or try booking a new seat.
          </p>
          <NuxtLink to="/event/book" class="book-link-btn"
            >Book a Seat</NuxtLink
          >
        </div>

        <div v-else class="results-section">
          <h2 class="results-title">
            {{ bookings.length }} booking{{ bookings.length > 1 ? "s" : "" }}
            found
          </h2>

          <div
            class="booking-card"
            v-for="booking in bookings"
            :key="booking.id"
          >
            <div class="booking-card-header">
              <div class="bus-info">
                <span class="bus-icon-sm">🚌</span>
                <div>
                  <p class="bus-name">{{ booking.bus_name }}</p>
                  <p class="booking-date">
                    {{ formatDate(booking.week_date) }}
                  </p>
                </div>
              </div>
              <span
                class="status-badge"
                :class="`status-${booking.payment_status}`"
              >
                {{ booking.payment_status }}
              </span>
            </div>

            <div class="booking-card-body">
              <div class="booking-detail-row">
                <span class="detail-label">Passenger</span>
                <span class="detail-value">{{ booking.user_name }}</span>
              </div>
              <div class="booking-detail-row">
                <span class="detail-label">Seat Number</span>
                <span class="detail-value seat-highlight"
                  >Seat {{ booking.seat_number }}</span
                >
              </div>
              <div class="booking-detail-row">
                <span class="detail-label">Amount</span>
                <span class="detail-value">{{
                  formatCurrency(booking.amount)
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

interface BookingStatus {
  id: string;
  user_name: string;
  user_phone: string;
  seat_number: number;
  bus_name: string;
  week_date: string;
  payment_status: string;
  amount: number;
}

const searchQuery = ref("");
const isSearching = ref(false);
const hasSearched = ref(false);
const searchError = ref("");
const bookings = ref<BookingStatus[]>([]);

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-NG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatCurrency = (amount: number) =>
  "₦" + (amount || 0).toLocaleString("en-NG");

const findBooking = async () => {
  searchError.value = "";
  const query = searchQuery.value.trim();

  if (!query) {
    searchError.value = "Please enter your email or phone number.";
    return;
  }

  isSearching.value = true;
  hasSearched.value = false;
  bookings.value = [];

  try {
    const isEmail = query.includes("@");
    const params = isEmail
      ? `email=${encodeURIComponent(query)}`
      : `phone=${encodeURIComponent(query)}`;
    const data: any = await $fetch(`/api/event/book/status?${params}`);
    bookings.value = data ?? [];
    hasSearched.value = true;
  } catch (err: any) {
    if (err?.status === 404) {
      bookings.value = [];
      hasSearched.value = true;
    } else {
      searchError.value =
        err?.data?.message || "Something went wrong. Please try again.";
    }
  } finally {
    isSearching.value = false;
  }
};
</script>

<style scoped>
.status-page {
  min-height: 100vh;
  background: #fdf9f3;
  font-family: "Lato", sans-serif;
  padding-bottom: 60px;
}

/* Header */
.page-header {
  background: #113768;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
}

.back-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.back-link:hover {
  color: #fff;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-logo {
  font-size: 22px;
}

.header-title {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #fff;
}

/* Content */
.page-content {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px 16px;
}

/* Search Card */
.search-card {
  background: #fff;
  border-radius: 16px;
  padding: 24px 20px;
  box-shadow: 0 2px 14px rgba(17, 55, 104, 0.08);
  margin-bottom: 20px;
}

.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.page-subtitle {
  font-size: 14px;
  color: #888;
  margin: 0 0 20px;
  line-height: 1.5;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #444;
  margin-bottom: 6px;
}

.form-input {
  width: 100%;
  padding: 13px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
  font-family: "Lato", sans-serif;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #113768;
}

.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 12px;
  padding: 8px 12px;
  background: #fff5f5;
  border-radius: 8px;
}

.primary-btn {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}

.primary-btn:hover:not(:disabled) {
  background: #ef9137;
}

.primary-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* Loading */
.loading-state {
  text-align: center;
  padding: 40px 20px;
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

/* Not Found Card */
.not-found-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 24px;
  box-shadow: 0 2px 14px rgba(17, 55, 104, 0.08);
  text-align: center;
}

.not-found-icon {
  font-size: 48px;
  margin-bottom: 14px;
}

.not-found-title {
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.not-found-desc {
  font-size: 14px;
  color: #555;
  margin: 0 0 8px;
}

.not-found-hint {
  font-size: 13px;
  color: #aaa;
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

/* Results */
.results-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.results-title {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: #113768;
  margin: 0;
}

.booking-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
  overflow: hidden;
}

.booking-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  gap: 12px;
}

.bus-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bus-icon-sm {
  font-size: 28px;
}

.bus-name {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 2px;
}

.booking-date {
  font-size: 12px;
  color: #888;
  margin: 0;
}

.status-badge {
  display: inline-block;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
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

.booking-card-body {
  padding: 16px 20px;
}

.booking-detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 0;
  border-bottom: 1px solid #f7f7f7;
}

.booking-detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 12px;
  color: #aaa;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.seat-highlight {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  color: #ef9137;
}
</style>
