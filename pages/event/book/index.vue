<template>
  <div class="booking-page">
    <!-- Header (hidden for logged-in members who get the layout navbar instead) -->

    <header data-v-1a9909af="" v-if="!isMember" class="booking-header">
      <img
        src="~/assets/logos/Transplify-logo.png"
        alt="Transplify"
        class="auth-logo"
      />
    </header>

    <!-- Beautiful Step Progress Bar -->
    <div class="progress-bar-wrap">
      <div class="progress-track">
        <div
          class="progress-fill"
          :style="{ width: `${((step - 1) / 3) * 100}%` }"
        />
      </div>
      <div class="progress-steps">
        <div
          v-for="(label, i) in [
            'Trip Key',
            'Choose Seat',
            'Payment',
            'Confirmed',
          ]"
          :key="i"
          class="progress-step"
          :class="{
            'ps-done': step > i + 1,
            'ps-active': step === i + 1,
          }"
        >
          <div class="ps-circle">
            <svg
              v-if="step > i + 1"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 12l5 5L20 7"
                stroke="#fff"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span v-else class="ps-num">{{ i + 1 }}</span>
          </div>
          <span class="ps-label">{{ label }}</span>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="toast.show" class="toast" :class="`toast-${toast.type}`">
      {{ toast.message }}
    </div>

    <div class="booking-content">
      <!-- STEP 1: Enter Key -->
      <div v-if="step === 1" class="step-card">
        <h2 class="step-title">Enter Your Trip Key</h2>
        <p class="step-desc">
          Enter the 8-digit alphanumeric code provided by your trip coordinator
          or carrier
        </p>

        <div class="form-group">
          <input
            v-model="sessionKey"
            type="text"
            class="key-input"
            placeholder="TRIP-A4X9"
            maxlength="12"
            @input="sessionKey = (sessionKey as string).toUpperCase()"
            @keyup.enter="validateKey"
          />
        </div>

        <p v-if="keyError" class="field-error">{{ keyError }}</p>

        <button
          class="primary-btn"
          @click="validateKey"
          :disabled="isValidating"
        >
          {{ isValidating ? "Validating..." : "Validate Key" }}
        </button>

        <div v-if="!isMember" class="member-actions">
          <NuxtLink to="/event/book/login" class="subscribe-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                fill="currentColor"
              />
            </svg>
            Subscribe for Trips
          </NuxtLink>
          <!-- 
          <NuxtLink to="/event/book/status" class="status-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                fill="currentColor"
              />
            </svg>
            Check Booking Status
          </NuxtLink>
          -->
        </div>
        <!-- 
        <div class="admin-divider"><span>Administration</span></div>

        <NuxtLink to="/event/admin/login" class="admin-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"
              fill="currentColor"
            />
          </svg>
          Login as Admin
        </NuxtLink>
        -->
      </div>

      <!-- Session Info (shown after step 1 passes) -->
      <div v-if="step >= 2 && sessionData" class="session-info-banner">
        <div class="session-info-item">
          <span class="sib-label">Bus</span>
          <span class="sib-value">{{ sessionData.bus_name }}</span>
        </div>
        <div class="session-info-item">
          <span class="sib-label">Date</span>
          <span class="sib-value">{{ formatDate(sessionData.week_date) }}</span>
        </div>
        <div class="session-info-item">
          <span class="sib-label">Price</span>
          <span class="sib-value sib-price">{{
            formatCurrency(sessionData.amount_per_seat)
          }}</span>
        </div>
        <div class="session-info-item">
          <span class="sib-label">Available</span>
          <span class="sib-value" :class="{ 'sib-sold-out': isFullyBooked }">
            {{
              isFullyBooked
                ? "Fully Booked"
                : `${sessionData.seats_available - (sessionData.booked_seat_numbers?.length ?? 0)} seats`
            }}
          </span>
        </div>
        <div
          v-if="sessionData.pickup_location"
          class="session-info-item sib-location"
        >
          <span class="sib-label">Pickup</span>
          <span class="sib-value sib-location-value">{{
            sessionData.pickup_location
          }}</span>
        </div>
        <div
          v-if="sessionData.dropoff_location"
          class="session-info-item sib-location"
        >
          <span class="sib-label">Dropoff</span>
          <span class="sib-value sib-location-value">{{
            sessionData.dropoff_location
          }}</span>
        </div>
      </div>

      <!-- STEP 2: Fully Booked state -->
      <div
        v-if="step === 2 && isFullyBooked"
        class="step-card fully-booked-card"
      >
        <h2 class="step-title" style="text-align: center">Fully Booked</h2>
        <p class="step-desc" style="text-align: center">
          All seats for this session are taken. Check back later — the organiser
          may open more seats.
        </p>
        <button class="back-btn" @click="step = 1" style="margin-top: 8px">
          ← Try Another Session
        </button>
      </div>

      <!-- STEP 2: Choose Seat + Form -->
      <div v-if="step === 2 && !isFullyBooked" class="step-card">
        <h2 class="step-title">Choose Your Seat</h2>

        <!-- Seat Grid -->
        <div class="seat-legend">
          <div class="legend-item">
            <div class="legend-dot ld-available"></div>
            Available
          </div>
          <div class="legend-item">
            <div class="legend-dot ld-selected"></div>
            Selected
          </div>
          <div class="legend-item">
            <div class="legend-dot ld-booked"></div>
            Booked
          </div>
        </div>

        <div class="bus-visual">
          <div class="bus-front">
            <span class="bus-front-label">🚌 Driver</span>
          </div>
          <div class="seat-grid">
            <button
              v-for="seatNum in totalSeats"
              :key="seatNum"
              class="seat-btn"
              :class="{
                'seat-booked': isSeatBooked(seatNum),
                'seat-selected': selectedSeats.includes(seatNum),
                'seat-available':
                  !isSeatBooked(seatNum) && !selectedSeats.includes(seatNum),
              }"
              :disabled="isSeatBooked(seatNum)"
              @click="selectSeat(seatNum)"
            >
              {{ seatNum }}
            </button>
          </div>
        </div>

        <!-- Pickup dropdown (if multiple options) -->
        <div
          v-if="pickupOptions.length > 1"
          class="form-group location-select-group"
        >
          <label class="form-label"
            >Select Pickup Point <span class="required">*</span></label
          >
          <div class="location-select-wrap">
            <select v-model="selectedPickup" class="location-select" required>
              <option value="">-- Choose your pickup --</option>
              <option v-for="opt in pickupOptions" :key="opt" :value="opt">
                {{ opt }}
              </option>
            </select>
          </div>
          <p v-if="formErrors.pickup" class="field-error">
            {{ formErrors.pickup }}
          </p>
        </div>

        <!-- Dropoff dropdown (if multiple options) -->
        <div
          v-if="dropoffOptions.length > 1"
          class="form-group location-select-group"
        >
          <label class="form-label"
            >Select Dropoff Point <span class="required">*</span></label
          >
          <div class="location-select-wrap">
            <select v-model="selectedDropoff" class="location-select" required>
              <option value="">-- Choose your dropoff --</option>
              <option v-for="opt in dropoffOptions" :key="opt" :value="opt">
                {{ opt }}
              </option>
            </select>
          </div>
          <p v-if="formErrors.dropoff" class="field-error">
            {{ formErrors.dropoff }}
          </p>
        </div>

        <div v-if="selectedSeats.length" class="selected-seat-notice">
          {{
            selectedSeats.length === 1
              ? `Seat ${selectedSeats[0]} selected`
              : `Seats ${selectedSeats
                  .slice()
                  .sort((a, b) => a - b)
                  .join(", ")} selected (${selectedSeats.length} seats)`
          }}
        </div>

        <!-- Booking Form: only shown to guests OR logged-in users booking >1 seat -->
        <div class="form-section" v-if="!isMember || selectedSeats.length > 1">
          <h3 class="form-section-title">
            {{
              isMember && selectedSeats.length > 1
                ? "Your Details"
                : "Your Details"
            }}
          </h3>

          <!-- Show pre-filled info card for logged-in users with multi-seat -->
          <div v-if="isMember" class="member-prefill-notice">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              style="flex-shrink: 0"
            >
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <span
              >Seat 1 is booked under
              <strong>{{ memberData?.name }}</strong> ({{
                memberData?.phone
              }})</span
            >
          </div>

          <!-- Only show name/phone for guests (not logged-in members) -->
          <template v-if="!isMember">
            <div class="form-group">
              <label class="form-label"
                >Full Name <span class="required">*</span></label
              >
              <input
                v-model="form.name"
                type="text"
                class="form-input"
                placeholder="Enter your full name"
              />
              <p v-if="formErrors.name" class="field-error">
                {{ formErrors.name }}
              </p>
            </div>

            <div class="form-group">
              <label class="form-label"
                >Phone Number <span class="required">*</span></label
              >
              <input
                v-model="form.phone"
                type="tel"
                class="form-input"
                placeholder="08012345678"
              />
              <p v-if="formErrors.phone" class="field-error">
                {{ formErrors.phone }}
              </p>
            </div>

            <div class="form-group">
              <label class="form-label"
                >Email <span class="optional">(optional)</span></label
              >
              <input
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="your@email.com"
              />
            </div>
          </template>
        </div>

        <!-- Additional passenger names for multi-seat bookings -->
        <div
          v-if="additionalPassengers.length"
          class="form-section"
          style="margin-top: 16px; padding-top: 16px"
        >
          <h3 class="form-section-title">Additional Passengers</h3>
          <div
            v-for="(p, i) in additionalPassengers"
            :key="i"
            class="additional-passenger-block"
          >
            <p class="passenger-block-label">
              Passenger {{ i + 2 }} — Seat
              {{
                selectedSeats.slice().sort((a: number, b: number) => a - b)[
                  i + 1
                ]
              }}
            </p>
            <div class="form-group">
              <label class="form-label"
                >Full Name <span class="required">*</span></label
              >
              <input
                v-model="p.name"
                type="text"
                class="form-input"
                :placeholder="`Full name of passenger ${i + 2}`"
              />
              <p v-if="formErrors[`passenger_${i}_name`]" class="field-error">
                {{ formErrors[`passenger_${i}_name`] }}
              </p>
            </div>
            <div class="form-group">
              <label class="form-label"
                >Phone Number <span class="required">*</span></label
              >
              <input
                v-model="p.phone"
                type="tel"
                class="form-input"
                :placeholder="`08012345678`"
              />
              <p v-if="formErrors[`passenger_${i}_phone`]" class="field-error">
                {{ formErrors[`passenger_${i}_phone`] }}
              </p>
            </div>
          </div>
        </div>

        <p v-if="formErrors.seat" class="field-error">{{ formErrors.seat }}</p>

        <button class="primary-btn" @click="proceedToPayment">
          Proceed to Payment
        </button>

        <button class="back-btn" @click="step = 1">Back</button>
      </div>

      <!-- STEP 3: Payment -->
      <div v-if="step === 3" class="step-card">
        <h2 class="step-title">Confirm & Pay</h2>

        <div class="summary-card">
          <div class="summary-row" v-if="!additionalPassengers.length">
            <span class="summary-label">Name</span>
            <span class="summary-value">{{ form.name }}</span>
          </div>
          <div
            v-if="additionalPassengers.length"
            class="summary-row summary-passengers"
          >
            <span class="summary-label">Passengers</span>
            <span class="summary-value" style="text-align: right">
              <span class="passenger-tag"
                >{{ form.name }} · {{ form.phone }}</span
              >
              <span
                v-for="(p, i) in additionalPassengers"
                :key="i"
                class="passenger-tag"
                >{{ p.name }} · {{ p.phone }}</span
              >
            </span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Phone</span>
            <span class="summary-value">{{ form.phone }}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">{{
              selectedSeats.length > 1 ? "Seats" : "Seat"
            }}</span>
            <span class="summary-value">{{
              selectedSeats
                .slice()
                .sort((a, b) => a - b)
                .join(", ")
            }}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Bus</span>
            <span class="summary-value">{{ sessionData?.bus_name }}</span>
          </div>
          <div class="summary-row summary-total">
            <span class="summary-label">Total Amount</span>
            <span class="summary-value price-big">{{
              formatCurrency(
                (sessionData?.amount_per_seat ?? 0) * selectedSeats.length,
              )
            }}</span>
          </div>
        </div>

        <div class="no-refund-notice">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            style="flex-shrink: 0; margin-top: 1px"
          >
            <path
              d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            ><strong>No Refund Policy:</strong> All ticket payments are
            non-refundable once confirmed. Please review your details before
            proceeding.</span
          >
        </div>

        <p v-if="paymentError" class="field-error">{{ paymentError }}</p>

        <button
          class="primary-btn pay-btn"
          @click="initiatePayment"
          :disabled="isProcessing || isCheckingAvailability"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style="flex-shrink: 0"
          >
            <rect
              x="2"
              y="5"
              width="20"
              height="14"
              rx="2"
              stroke="currentColor"
              stroke-width="2"
            />
            <path d="M2 10h20" stroke="currentColor" stroke-width="2" />
          </svg>
          {{
            isCheckingAvailability
              ? "Checking availability..."
              : isProcessing
              ? "Processing..."
              : `Pay ${formatCurrency((sessionData?.amount_per_seat ?? 0) * selectedSeats.length)} with Paystack`
          }}
        </button>

        <!-- Wallet payment option for logged-in members -->
        <div v-if="isMember" class="wallet-pay-section">
          <div class="wallet-pay-divider"><span>or</span></div>
          <div
            class="wallet-balance-info"
            :class="{
              'wallet-insufficient':
                memberWalletBalance <
                (sessionData?.amount_per_seat ?? 0) * selectedSeats.length,
            }"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              style="flex-shrink: 0"
            >
              <path
                d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                d="M16 12h5v4h-5a2 2 0 010-4z"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
            Wallet balance:
            <strong>{{ formatCurrency(memberWalletBalance) }}</strong>
          </div>
          <button
            v-if="
              memberWalletBalance >=
              (sessionData?.amount_per_seat ?? 0) * selectedSeats.length
            "
            class="wallet-pay-btn"
            @click="payWithWallet"
            :disabled="isProcessing || isCheckingAvailability"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              style="flex-shrink: 0"
            >
              <path
                d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                d="M16 12h5v4h-5a2 2 0 010-4z"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
            {{
              isCheckingAvailability
                ? "Checking availability..."
                : isProcessing
                ? "Processing..."
                : `Pay ${formatCurrency((sessionData?.amount_per_seat ?? 0) * selectedSeats.length)} with Wallet`
            }}
          </button>
          <p v-else class="wallet-low-hint">
            <NuxtLink to="/event/book/wallet/fund" class="fund-link"
              >Top up wallet</NuxtLink
            >
            to use this payment method.
          </p>
        </div>

        <button class="back-btn" @click="step = 2" :disabled="isProcessing">
          Back
        </button>
      </div>

      <!-- STEP 4: Confirmation -->
      <div
        v-if="step === 4"
        class="step-card confirmation-card"
        id="ticket-print"
      >
        <div class="confirm-icon">
          <svg
            width="56"
            height="56"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" fill="#28a745" />
            <path
              d="M8 12.5l3 3 5-5"
              stroke="#fff"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <h2 class="confirm-title">Booking Confirmed!</h2>
        <p class="confirm-subtitle">
          Your seat has been reserved. See you on the bus!
        </p>

        <div class="ticket-card">
          <div class="ticket-header">
            <img
              src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
              alt="Transplify"
              class="ticket-bus-icon"
            />
            <div>
              <p class="ticket-bus-name">{{ bookingResult?.bus_name }}</p>
              <p class="ticket-date">
                {{ formatDate(bookingResult?.week_date) }}
              </p>
            </div>
          </div>

          <div class="ticket-divider"></div>

          <div class="ticket-details">
            <div class="ticket-detail-row">
              <span class="ticket-label">Passenger</span>
              <span class="ticket-value">{{ bookingResult?.user_name }}</span>
            </div>
            <div class="ticket-detail-row">
              <span class="ticket-label">Phone</span>
              <span class="ticket-value">{{ bookingResult?.user_phone }}</span>
            </div>
            <div class="ticket-detail-row">
              <span class="ticket-label">{{
                (bookingResult?.seat_numbers?.length ?? 0) > 1
                  ? "Seats"
                  : "Seat"
              }}</span>
              <span class="ticket-value seat-big">{{
                bookingResult?.seat_numbers
                  ?.slice()
                  .sort((a, b) => a - b)
                  .join(", ")
              }}</span>
            </div>
            <div class="ticket-detail-row">
              <span class="ticket-label">Amount Paid</span>
              <span class="ticket-value">{{
                formatCurrency(bookingResult?.total_amount ?? 0)
              }}</span>
            </div>
          </div>
        </div>

        <div class="confirm-actions">
          <button class="primary-btn" @click="downloadTicket">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              style="flex-shrink: 0"
            >
              <path
                d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Download Ticket
          </button>
          <button class="secondary-btn" @click="bookAnother">
            Book Another
          </button>
        </div>
      </div>
    </div>

    <!-- Booking Chat Assistant -->
    <BookingChat />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const { track } = useMixpanel();
const config = useRuntimeConfig();

// Member session
const isMember = ref(false);
const memberData = ref<{
  id: string;
  name: string;
  phone: string;
  email: string;
} | null>(null);
const memberWalletBalance = ref(0);

// State
const step = ref(1);
const sessionKey = ref("");
const isValidating = ref(false);
const isProcessing = ref(false);
const isCheckingAvailability = ref(false);
const keyError = ref("");
const paymentError = ref("");
const totalSeats = ref(14);
const selectedSeats = ref<number[]>([]);
const toast = reactive({ show: false, message: "", type: "success" });

interface SessionData {
  id: string;
  bus_name: string;
  week_date: string;
  amount_per_seat: number;
  seats_available: number;
  booked_seat_numbers: number[];
  pickup_location?: string | null;
  dropoff_location?: string | null;
}

interface BookingResult {
  user_name: string;
  user_phone: string;
  seat_numbers: number[];
  bus_name: string;
  week_date: string;
  total_amount: number;
}

const sessionData = ref<SessionData | null>(null);
const bookingResult = ref<BookingResult | null>(null);

const form = reactive({
  name: "",
  phone: "",
  email: "",
});

const additionalPassengers = reactive<{ name: string; phone: string }[]>([]);

const formErrors = reactive<Record<string, string>>({
  name: "",
  phone: "",
  seat: "",
  pickup: "",
  dropoff: "",
});

// Location selection (when admin provides multiple pickup/dropoff options)
const selectedPickup = ref("");
const selectedDropoff = ref("");

const pickupOptions = computed(() => {
  const raw = sessionData.value?.pickup_location ?? "";
  return raw
    ? raw
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean)
    : [];
});

const dropoffOptions = computed(() => {
  const raw = sessionData.value?.dropoff_location ?? "";
  return raw
    ? raw
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean)
    : [];
});

// Auto-select when only one option available
watch(pickupOptions, (opts) => {
  selectedPickup.value = opts.length === 1 ? opts[0] : "";
});

watch(dropoffOptions, (opts) => {
  selectedDropoff.value = opts.length === 1 ? opts[0] : "";
});

watch(
  () => selectedSeats.value.length,
  (newLen) => {
    const needed = Math.max(0, newLen - 1);
    while (additionalPassengers.length < needed)
      additionalPassengers.push({ name: "", phone: "" });
    additionalPassengers.splice(needed);
  },
);

const showToast = (message: string, type: "success" | "error" = "success") => {
  toast.message = message;
  toast.type = type;
  toast.show = true;
  setTimeout(() => {
    toast.show = false;
  }, 4000);
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-NG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatCurrency = (amount: number) => "₦" + amount.toLocaleString("en-NG");

const isSeatBooked = (num: number) => {
  return sessionData.value?.booked_seat_numbers?.includes(num) ?? false;
};

// True when every seat in the session is already booked
const isFullyBooked = computed(() => {
  if (!sessionData.value) return false;
  const total = sessionData.value.seats_available;
  const taken = sessionData.value.booked_seat_numbers?.length ?? 0;
  return taken >= total;
});

const selectSeat = (num: number) => {
  if (isSeatBooked(num)) return;
  const idx = selectedSeats.value.indexOf(num);
  if (idx === -1) {
    selectedSeats.value.push(num);
  } else {
    selectedSeats.value.splice(idx, 1);
  }
  formErrors.seat = "";
};

const validateKey = async () => {
  keyError.value = "";
  if (!sessionKey.value.trim()) {
    keyError.value = "Please enter a session key.";
    return;
  }

  isValidating.value = true;
  try {
    const data: any = await $fetch("/api/event/book/validate-key", {
      method: "POST",
      body: { session_key: sessionKey.value.trim().toUpperCase() },
    });
    // API returns { session, bus, booked_seat_numbers, seats_available, seats_taken }
    sessionData.value = {
      id: data.session.id,
      bus_name: data.bus?.name ?? "Bus",
      week_date: data.session.week_date,
      amount_per_seat: data.session.amount_per_seat,
      seats_available: data.session.seats_available,
      booked_seat_numbers: data.booked_seat_numbers ?? [],
      pickup_location: data.session.pickup_location ?? null,
      dropoff_location: data.session.dropoff_location ?? null,
    };
    totalSeats.value = data.session.seats_available ?? 14;
    step.value = 2;
    // isFullyBooked is computed — the fully-booked card renders automatically
  } catch (err: any) {
    keyError.value =
      err?.data?.statusMessage ||
      err?.data?.message ||
      "Invalid or expired session key.";
  } finally {
    isValidating.value = false;
  }
};

const proceedToPayment = () => {
  // Clear all errors
  Object.keys(formErrors).forEach((k) => {
    formErrors[k] = "";
  });

  let hasError = false;

  if (!selectedSeats.value.length) {
    formErrors.seat = "Please select at least one seat.";
    hasError = true;
  }

  // Pickup/dropoff validation when multiple options
  if (pickupOptions.value.length > 1 && !selectedPickup.value) {
    formErrors.pickup = "Please select a pickup point.";
    hasError = true;
  }
  if (dropoffOptions.value.length > 1 && !selectedDropoff.value) {
    formErrors.dropoff = "Please select a dropoff point.";
    hasError = true;
  }

  // Only validate name/phone for guests (not logged-in single-seat users)
  if (!isMember.value) {
    if (!form.name.trim()) {
      formErrors.name = "Full name is required.";
      hasError = true;
    }
    if (!form.phone.trim()) {
      formErrors.phone = "Phone number is required.";
      hasError = true;
    }
  }

  additionalPassengers.forEach((p, i) => {
    if (!p.name.trim()) {
      formErrors[`passenger_${i}_name`] =
        `Passenger ${i + 2} name is required.`;
      hasError = true;
    }
    if (!p.phone.trim()) {
      formErrors[`passenger_${i}_phone`] =
        `Passenger ${i + 2} phone is required.`;
      hasError = true;
    }
  });

  if (!hasError) {
    step.value = 3;
  }
};

const checkAvailabilityBeforePayment = async (): Promise<boolean> => {
  isCheckingAvailability.value = true;
  try {
    const result: any = await $fetch("/api/event/book/check-availability", {
      query: {
        sessionId: sessionData.value?.id,
        seatNumbers: selectedSeats.value.join(","),
      },
    });

    if (!result.available) {
      // Refresh booked seats list from response to sync with server state
      if (result.bookedSeatNumbers) {
        sessionData.value = {
          ...sessionData.value!,
          booked_seat_numbers: result.bookedSeatNumbers,
        };
        // Deselect any seats that are now taken
        const nowTaken: number[] = result.takenSeats;
        selectedSeats.value = selectedSeats.value.filter((s) => !nowTaken.includes(s));
      }

      if (result.takenSeats?.length) {
        showToast(
          `Seat(s) ${result.takenSeats.join(", ")} just got booked by someone else. Please select different seats.`,
          "error",
        );
      } else {
        showToast(
          `Only ${result.availableCount} seat(s) available. You selected ${selectedSeats.value.length}. Please adjust.`,
          "error",
        );
      }
      step.value = 2; // Return to seat selection
      return false;
    }
    return true;
  } catch (err: any) {
    // If check itself fails, allow payment to proceed — server will still guard it
    console.warn("[availability-check] pre-flight failed, proceeding anyway:", err?.message);
    return true;
  } finally {
    isCheckingAvailability.value = false;
  }
};

const initiatePayment = async () => {
  paymentError.value = "";

  // Pre-flight: confirm seats are still available before opening Paystack
  const stillAvailable = await checkAvailabilityBeforePayment();
  if (!stillAvailable) {
    return;
  }

  if (typeof window === "undefined" || !(window as any).PaystackPop) {
    paymentError.value =
      "Payment system is loading. Please try again in a moment.";
    return;
  }

  const paystackKey = config.public.paystackPublicKey;

  if (!paystackKey) {
    paymentError.value = "Payment is not configured. Please contact support.";
    return;
  }

  isProcessing.value = true;

  const amount =
    (sessionData.value?.amount_per_seat ?? 0) *
    selectedSeats.value.length *
    100;
  const email = form.email || `${form.phone}@transplify.app`;
  const ref = `transplify-event-${Date.now()}-${Math.floor(Math.random() * 100000)}`;

  const handler = (window as any).PaystackPop.setup({
    key: paystackKey,
    email,
    amount,
    currency: "NGN",
    ref,
    callback: (response: { reference: string }) => {
      handlePaystackCallback(response.reference).catch(() => {
        paymentError.value =
          "Payment received but booking failed. Reference: " +
          response.reference;
        isProcessing.value = false;
      });
    },
    onClose: () => {
      isProcessing.value = false;
      showToast("Payment was cancelled.", "error");
    },
  });

  handler.openIframe();
};

const handlePaystackCallback = async (reference: string) => {
  try {
    // Verify payment and create booking atomically — no seat held before payment
    const passengerNames = [
      form.name,
      ...additionalPassengers.map((p) => p.name),
    ];
    const passengerPhones = [
      form.phone,
      ...additionalPassengers.map((p) => p.phone),
    ];
    const created: any = await $fetch("/api/event/book/pay-and-create", {
      method: "POST",
      body: {
        session_id: sessionData.value?.id,
        user_name: form.name,
        user_phone: form.phone,
        user_email: form.email || null,
        seat_numbers: selectedSeats.value,
        paystack_reference: reference,
        passenger_names: passengerNames,
        passenger_phones: passengerPhones,
      },
    });

    bookingResult.value = {
      user_name: form.name,
      user_phone: form.phone,
      seat_numbers: selectedSeats.value,
      bus_name: sessionData.value?.bus_name ?? "",
      week_date: sessionData.value?.week_date ?? "",
      total_amount: created.total_amount ?? 0,
    };

    track("Booking Completed", {
      method: "paystack",
      reference,
      bus_name: bookingResult.value.bus_name,
      seat_count: bookingResult.value.seat_numbers.length,
      total_amount: bookingResult.value.total_amount,
      week_date: bookingResult.value.week_date,
    });
    step.value = 4;
  } catch (err: any) {
    paymentError.value =
      err?.data?.statusMessage ||
      err?.message ||
      "Payment recorded but booking failed. Please contact support.";
    showToast(paymentError.value, "error");
  } finally {
    isProcessing.value = false;
  }
};

const payWithWallet = async () => {
  paymentError.value = "";

  // Pre-flight: confirm seats are still available before charging wallet
  const stillAvailable = await checkAvailabilityBeforePayment();
  if (!stillAvailable) {
    return;
  }

  isProcessing.value = true;
  try {
    const passengerNames = [
      form.name,
      ...additionalPassengers.map((p) => p.name),
    ];
    const passengerPhones = [
      form.phone,
      ...additionalPassengers.map((p) => p.phone),
    ];
    const created: any = await $fetch("/api/event/book/pay-with-wallet", {
      method: "POST",
      body: {
        session_id: sessionData.value?.id,
        user_name: form.name,
        user_phone: form.phone,
        user_email: form.email || null,
        seat_numbers: selectedSeats.value,
        member_id: memberData.value?.id,
        passenger_names: passengerNames,
        passenger_phones: passengerPhones,
      },
    });
    memberWalletBalance.value = Math.max(
      0,
      memberWalletBalance.value - (created.total_amount ?? 0),
    );
    bookingResult.value = {
      user_name: form.name,
      user_phone: form.phone,
      seat_numbers: selectedSeats.value,
      bus_name: sessionData.value?.bus_name ?? "",
      week_date: sessionData.value?.week_date ?? "",
      total_amount: created.total_amount ?? 0,
    };
    track("Booking Completed", {
      method: "wallet",
      bus_name: bookingResult.value.bus_name,
      seat_count: bookingResult.value.seat_numbers.length,
      total_amount: bookingResult.value.total_amount,
      week_date: bookingResult.value.week_date,
    });
    step.value = 4;
  } catch (err: any) {
    paymentError.value =
      err?.data?.statusMessage ||
      err?.message ||
      "Wallet payment failed. Please try again.";
    showToast(paymentError.value, "error");
  } finally {
    isProcessing.value = false;
  }
};

const printTicket = () => {
  window.print();
};

const bookAnother = () => {
  step.value = 1;
  sessionKey.value = "";
  selectedSeats.value = [];
  selectedPickup.value = "";
  selectedDropoff.value = "";
  additionalPassengers.splice(0);
  form.name = memberData.value?.name ?? "";
  form.phone = memberData.value?.phone ?? "";
  form.email = memberData.value?.email ?? "";
  sessionData.value = null;
  bookingResult.value = null;
  paymentError.value = "";
  keyError.value = "";
};

const downloadTicket = async () => {
  const el = document.getElementById("ticket-print");
  if (!el) return;
  const actionsEl = el.querySelector(".confirm-actions") as HTMLElement | null;
  if (actionsEl) actionsEl.style.display = "none";
  try {
    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(el, {
      backgroundColor: "#ffffff",
      scale: 2,
    });
    const link = document.createElement("a");
    link.download = `transplify-ticket-${bookingResult.value?.seat_numbers?.join("-") ?? "booking"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } finally {
    if (actionsEl) actionsEl.style.display = "";
  }
};

// Supabase client for realtime (only if available)
const supabase = useSupabaseClient();
let realtimeChannel: ReturnType<typeof supabase.channel> | null = null;

/** Subscribe to live booking inserts for the current session */
const subscribeToSeatUpdates = (sessionId: string) => {
  if (realtimeChannel) {
    supabase.removeChannel(realtimeChannel);
  }
  realtimeChannel = supabase
    .channel(`event-bookings-${sessionId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "event_bookings",
        filter: `session_id=eq.${sessionId}`,
      },
      (payload: any) => {
        const newSeat = payload.new?.seat_number;
        const status = payload.new?.payment_status;
        if (newSeat && (status === "paid" || status === "subscribed")) {
          if (!sessionData.value) return;
          // Add the new seat to booked list if not already there
          const booked = sessionData.value.booked_seat_numbers ?? [];
          if (!booked.includes(newSeat)) {
            sessionData.value = {
              ...sessionData.value,
              booked_seat_numbers: [...booked, newSeat],
            };
          }
          // Deselect the seat if someone else just grabbed it
          const idx = selectedSeats.value.indexOf(newSeat);
          if (idx !== -1) {
            selectedSeats.value.splice(idx, 1);
            showToast(
              `Seat ${newSeat} was just taken by another user.`,
              "error",
            );
          }
        }
      },
    )
    .subscribe();
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (stored) {
      memberData.value = JSON.parse(stored);
      isMember.value = true;
      setPageLayout("event-book");
      // Pre-fill the booking form with member details
      form.name = memberData.value!.name;
      form.phone = memberData.value!.phone;
      form.email = memberData.value!.email;
      // Fetch wallet balance for wallet-pay option
      try {
        const walletData: any = await $fetch(
          `/api/event/book/member/wallet?memberId=${memberData.value!.id}`,
        );
        memberWalletBalance.value = walletData?.balance ?? 0;
      } catch {
        /* ignore */
      }
    }
  } catch {
    // not logged in — public flow unchanged
  }
});

let sessionChannel: ReturnType<typeof supabase.channel> | null = null;

/** Watch for admin capacity updates so the sold-out banner re-evaluates */
const subscribeToSessionUpdates = (sessionId: string) => {
  if (sessionChannel) supabase.removeChannel(sessionChannel);
  sessionChannel = supabase
    .channel(`event-session-${sessionId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "event_booking_sessions",
        filter: `id=eq.${sessionId}`,
      },
      (payload: any) => {
        if (!sessionData.value) return;
        if (payload.new?.seats_available !== undefined) {
          sessionData.value = {
            ...sessionData.value,
            seats_available: payload.new.seats_available,
          };
        }
        if (payload.new?.is_open === false) {
          showToast("This session has been closed by the organiser.", "error");
        }
      },
    )
    .subscribe();
};

// Start realtime when session is validated
watch(
  () => sessionData.value?.id,
  (id) => {
    if (id) {
      subscribeToSeatUpdates(id);
      subscribeToSessionUpdates(id);
    }
  },
);

onUnmounted(() => {
  if (realtimeChannel) supabase.removeChannel(realtimeChannel);
  if (sessionChannel) supabase.removeChannel(sessionChannel);
});
</script>

<style scoped>
.booking-page {
  min-height: 100vh;
  background: #fdf9f3;
  font-family: "Lato", sans-serif;
  padding-bottom: 60px;
}

/* Header */
.booking-header {
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 20px;
}

.header-logo-img {
  width: 30px;
  height: auto;
}

.header-title {
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.header-title-event {
  color: #ef9137;
}

.auth-logo {
  width: 70px;
  height: auto;
}
/* ── Beautiful Progress Bar ───────────────────────────── */
.progress-bar-wrap {
  padding: 20px 16px 10px;
  position: relative;
}

.progress-track {
  height: 4px;
  background: #e8e8e8;
  border-radius: 99px;
  margin: 0 24px 0 24px;
  position: relative;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #113768, #ef9137);
  border-radius: 99px;
  transition: width 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  margin-top: -12px;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.ps-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e8e8e8;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #e8e8e8;
  transition:
    background 0.3s,
    box-shadow 0.3s;
  z-index: 2;
}

.ps-num {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
}

.ps-label {
  font-size: 10px;
  font-weight: 600;
  color: #bbb;
  text-align: center;
  transition: color 0.3s;
  white-space: nowrap;
  letter-spacing: 0.02em;
}

/* Active step */
.ps-active .ps-circle {
  background: #113768;
  box-shadow: 0 0 0 3px rgba(17, 55, 104, 0.18);
}

.ps-active .ps-num {
  color: #fff;
}

.ps-active .ps-label {
  color: #113768;
  font-weight: 700;
}

/* Done step */
.ps-done .ps-circle {
  background: linear-gradient(135deg, #1a8c40, #28a745);
  box-shadow: 0 0 0 3px rgba(26, 140, 64, 0.18);
}

.ps-done .ps-label {
  color: #1a8c40;
}

/* Toast */
.toast {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  max-width: 90vw;
  text-align: center;
  animation: slideDown 0.3s ease;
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

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

/* Content */
.booking-content {
  max-width: 480px;
  margin: 0 auto;
  padding: 20px 16px;
}

/* Session Info Banner */
.session-info-banner {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.06);
}

.session-info-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sib-label {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sib-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.sib-price {
  color: #28a745;
  font-family: "Lexend", sans-serif;
  font-size: 16px;
}

.sib-sold-out {
  color: #cc2222;
  font-weight: 700;
}

.sib-location {
  flex-basis: 100%;
}
.sib-location-value {
  font-size: 13px;
}

/* Fully booked card */
.fully-booked-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.fully-booked-icon {
  font-size: 48px;
  margin-bottom: 4px;
}

/* Step Card */
.step-card {
  background: #fff;
  border-radius: 16px;
  padding: 24px 20px;
  box-shadow: 0 2px 14px rgba(17, 55, 104, 0.08);
}

.step-title {
  font-family: "Lexend", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.step-desc {
  font-size: 14px;
  color: #888;
  margin: 0 0 20px;
  line-height: 1.5;
}

/* Key Input */
.key-input {
  width: 100%;
  padding: 16px;
  border: 2px solid #ddd;
  border-radius: 12px;
  font-size: 22px;
  font-family: "Lexend", sans-serif;
  font-weight: 700;
  text-align: center;
  letter-spacing: 3px;
  color: #113768;
  outline: none;
  box-sizing: border-box;
  text-transform: uppercase;
  transition: border-color 0.2s;
  margin-bottom: 4px;
}

.key-input:focus {
  border-color: #113768;
}

/* Form Group */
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

.required {
  color: #dc3545;
}

.optional {
  color: #aaa;
  font-weight: 400;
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

.field-error {
  font-size: 12px;
  color: #dc3545;
  margin: 4px 0 0;
}

/* Seat Grid */
.seat-legend {
  display: flex;
  gap: 16px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #666;
}

.legend-dot {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.ld-available {
  background: #e8f0fb;
  border: 1.5px solid #b8ccf0;
}
.ld-selected {
  background: #ef9137;
}
.ld-booked {
  background: #e0e0e0;
}

.bus-visual {
  background: #f4f6f9;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 14px;
}

.bus-front {
  text-align: center;
  margin-bottom: 12px;
}

.bus-front-label {
  font-size: 12px;
  color: #888;
  background: #fff;
  padding: 4px 12px;
  border-radius: 20px;
}

.seat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.seat-btn {
  width: 100%;
  aspect-ratio: 1;
  min-height: 44px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.seat-available {
  background: #e8f0fb;
  color: #113768;
  border: 1.5px solid #b8ccf0;
}

.seat-available:hover {
  background: #c5d8f8;
  transform: scale(1.05);
}

.seat-selected {
  background: #ef9137;
  color: #fff;
  transform: scale(1.08);
  box-shadow: 0 2px 8px rgba(239, 145, 55, 0.4);
}

.seat-booked {
  background: #e0e0e0;
  color: #bbb;
  cursor: not-allowed;
}

.selected-seat-notice {
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: #ef9137;
  margin-bottom: 16px;
  padding: 8px;
  background: #fef3e6;
  border-radius: 8px;
}

/* Location dropdown */
.location-select-group {
  margin-top: 4px;
}

.location-select-wrap {
  position: relative;
}

.location-select {
  width: 100%;
  padding: 13px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fff;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
  box-sizing: border-box;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M14.0607 5.5L13.5303 6.03L8.707 10.854C8.316 11.244 7.684 11.244 7.293 10.854L2.47 6.03L1.94 5.5L3 4.44L3.53 4.97L8 9.44L12.47 4.97L13 4.44L14.0607 5.5Z' fill='%23aaa'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}

.location-select:focus {
  border-color: #113768;
}

/* Member pre-fill notice */
.member-prefill-notice {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f0f4ff;
  border: 1.5px solid #c7d8f8;
  color: #1a3a6e;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  margin-bottom: 14px;
  line-height: 1.5;
}

/* Form section */
.form-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.form-section-title {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 16px;
}

/* Summary Card */
.summary-card {
  background: #f4f6f9;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e8e8e8;
  gap: 12px;
}

.summary-row:last-child {
  border-bottom: none;
}

.summary-total {
  padding-top: 12px;
  margin-top: 4px;
}

.summary-passengers .summary-value {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.passenger-tag {
  font-size: 13px;
  font-weight: 600;
  color: #222;
}

.additional-passenger-block {
  background: #f8f9fb;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 14px 16px 6px;
  margin-bottom: 12px;
}

.passenger-block-label {
  font-size: 12px;
  font-weight: 700;
  color: #113768;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 12px;
}

.summary-label {
  font-size: 13px;
  color: #888;
  font-weight: 500;
}

.summary-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
  text-align: right;
}

.price-big {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  color: #113768;
}

/* Buttons */
.primary-btn {
  width: 100%;
  padding: 15px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.primary-btn:hover:not(:disabled) {
  background: #ef9137;
}

.primary-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.member-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.subscribe-btn {
  width: 100%;
  padding: 13px 10px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
  box-sizing: border-box;
  background: transparent;
  color: #113768;
  border: 1.5px solid #113768;
}

.subscribe-btn:hover {
  background: #113768;
  color: #fff;
}

.status-btn {
  align-self: center;
  padding: 7px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
  box-sizing: border-box;
  background: transparent;
  color: #aaa;
  border: 1px solid #ddd;
}

.status-btn:hover {
  color: #113768;
  border-color: #113768;
}

.admin-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.admin-divider::before,
.admin-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e8e8e8;
}

.admin-divider span {
  font-size: 11px;
  font-weight: 700;
  color: #bbb;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  white-space: nowrap;
}

.admin-btn {
  width: 100%;
  padding: 12px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  background: #f8f9fa;
  color: #555;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
  box-sizing: border-box;
}

.admin-btn:hover {
  background: #ef9137;
  color: #fff;
  border-color: #ef9137;
}

.no-refund-notice {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #fff8e6;
  border: 1px solid #f5c08a;
  color: #8a5700;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 4px;
}

.wallet-pay-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wallet-pay-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #bbb;
  font-size: 12px;
}

.wallet-pay-divider::before,
.wallet-pay-divider::after {
  content: "";
  flex: 1;
  border-top: 1px solid #e0e0e0;
}

.wallet-balance-info {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #555;
  padding: 8px 12px;
  background: #f4f6f9;
  border-radius: 8px;
}

.wallet-insufficient {
  color: #aa3300;
  background: #fff4f0;
}

.wallet-pay-btn {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.wallet-pay-btn:hover:not(:disabled) {
  background: #ef9137;
}

.wallet-pay-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.wallet-low-hint {
  font-size: 12px;
  color: #999;
  text-align: center;
}

.fund-link {
  color: #113768;
  font-weight: 700;
  text-decoration: none;
}

.fund-link:hover {
  text-decoration: underline;
}

.pay-btn {
  background: #28a745;
  margin-top: 16px;
}

.pay-btn:hover:not(:disabled) {
  background: #218838;
}

.back-btn {
  width: 100%;
  padding: 12px;
  background: transparent;
  color: #888;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: border-color 0.2s;
}

.back-btn:hover:not(:disabled) {
  border-color: #113768;
  color: #113768;
}

/* Confirmation */
.confirmation-card {
  text-align: center;
}

.confirm-icon {
  margin-bottom: 16px;
}

.confirm-title {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.confirm-subtitle {
  font-size: 14px;
  color: #888;
  margin: 0 0 24px;
}

.ticket-card {
  background: #fff;
  border: 2px dashed #ddd;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 24px;
  text-align: left;
}

.ticket-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.ticket-bus-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.ticket-bus-name {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 2px;
}

.ticket-date {
  font-size: 13px;
  color: #888;
  margin: 0;
}

.ticket-divider {
  height: 1px;
  background: #eee;
  margin-bottom: 16px;
}

.ticket-detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 0;
  border-bottom: 1px solid #f5f5f5;
}

.ticket-detail-row:last-child {
  border-bottom: none;
}

.ticket-label {
  font-size: 12px;
  color: #aaa;
  font-weight: 600;
  text-transform: uppercase;
}

.ticket-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}

.seat-big {
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  color: #ef9137;
}

.confirm-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.secondary-btn {
  width: 100%;
  padding: 13px;
  background: transparent;
  color: #113768;
  border: 2px solid #113768;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.secondary-btn:hover {
  background: #113768;
  color: #fff;
}

/* Print styles */
@media print {
  .booking-header,
  .step-indicator,
  .session-info-banner,
  .confirm-actions,
  .toast,
  .back-btn,
  .primary-btn {
    display: none !important;
  }

  .booking-page {
    background: #fff;
    padding: 0;
  }

  .booking-content {
    max-width: 100%;
    padding: 0;
  }

  .step-card {
    box-shadow: none;
    padding: 20px 0;
  }

  .ticket-card {
    border: 2px dashed #999;
    page-break-inside: avoid;
  }

  .confirm-title,
  .confirm-subtitle,
  .confirm-icon {
    display: block !important;
  }
}

/* Responsive */
@media screen and (max-width: 400px) {
  .seat-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }

  .seat-btn {
    font-size: 12px;
  }

  .session-info-banner {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
