<template>
  <div class="page-wrapper">
    <div class="detail-container">
      <!-- Header -->
      <header class="app-header">
        <button class="header-back-btn" @click="navigateTo('/?tab=bookings')">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <div class="header-left">
          <h2 class="header-greeting">Booking Details</h2>
        </div>
      </header>

      <!-- Loading -->
      <div v-if="isLoading" class="loading-state">
        Loading booking details...
      </div>

      <!-- Error -->
      <div v-else-if="errorMsg" class="loading-state">
        {{ errorMsg }}
      </div>

      <!-- Content -->
      <div v-else-if="booking" class="detail-content">
        <!-- Trip Amount Banner -->
        <div class="trip-banner">
          <div class="trip-type-row">
            <span class="trip-type-badge">{{
              booking.vehicle_name
                ? booking.vehicle_name + " · Charter"
                : "Charter"
            }}</span>
            <div class="trip-amount-section">
              <span class="trip-amount-label">Trip amount</span>
              <span class="trip-amount-hash">{{
                formatCurrency(booking.fare_max || booking.estimated_fare)
              }}</span>
            </div>
          </div>
        </div>

        <!-- Trip Info -->
        <div class="trip-info-section">
          <div class="info-grid">
            <div class="info-item">
              <p class="info-label">Takeoff Time</p>
              <p class="info-value">
                {{ formatTime12(booking.departure_time) }}
              </p>
            </div>
            <div class="info-item">
              <p class="info-label">Date</p>
              <p class="info-value">
                {{ formatDateLong(booking.departure_date) }}
              </p>
            </div>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <p class="info-label">Return Time</p>
              <p class="info-value">{{ formatTime12(booking.return_time) }}</p>
            </div>
            <div class="info-item">
              <p class="info-label">Date</p>
              <p class="info-value">
                {{ formatDateLong(booking.return_date) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Route -->
        <div class="route-section">
          <div class="route-row">
            <span class="route-dot pickup"></span>
            <span class="route-text">{{ booking.pickup_location }}</span>
          </div>
          <div class="route-line"></div>
          <div class="route-row">
            <span class="route-dot dropoff"></span>
            <span class="route-text">{{ booking.dropoff_location }}</span>
          </div>
        </div>

        <div class="section-divider"></div>

        <!-- Cancelled Notice -->
        <div v-if="booking.status === 'cancelled'" class="cancelled-notice">
          <p>This booking has been cancelled.</p>
        </div>

        <!-- Booking Timeline -->
        <div v-else class="progress-section">
          <h3 class="section-heading">Timeline</h3>

          <div class="timeline">
            <!-- 1. Request Placed -->
            <div class="timeline-item">
              <div class="timeline-dot completed"></div>
              <div
                class="timeline-connector"
                :class="{ 'connector-completed': isDriverConfirmed }"
              ></div>
              <div class="timeline-content">
                <p class="timeline-title">Request Placed</p>
                <p class="timeline-date">
                  We are waiting for a driver to accept your request
                </p>
              </div>
            </div>

            <!-- 2. Driver Confirmed -->
            <div class="timeline-item">
              <div
                class="timeline-dot"
                :class="{ completed: isDriverConfirmed }"
              ></div>
              <div
                class="timeline-connector"
                :class="{ 'connector-completed': isPaymentConfirmed }"
              ></div>
              <div class="timeline-content">
                <p
                  class="timeline-title"
                  :class="{ 'text-muted': !isDriverConfirmed }"
                >
                  Driver Confirmed
                </p>
                <template v-if="isDriverConfirmed">
                  <p class="timeline-date">
                    A driver has accepted your request and would be scheduled
                    for your trip
                  </p>
                </template>
              </div>
            </div>

            <!-- 3. Make Payment -->
            <div class="timeline-item">
              <div
                class="timeline-dot"
                :class="{ completed: isPaymentConfirmed }"
              ></div>
              <div
                class="timeline-connector"
                :class="{ 'connector-completed': isPaymentConfirmed }"
              ></div>
              <div class="timeline-content">
                <p
                  class="timeline-title"
                  :class="{ 'text-muted': !isDriverConfirmed }"
                >
                  Make Payment
                </p>
                <template v-if="isDriverConfirmed && !isPaymentConfirmed">
                  <div v-if="booking.agreed_price" class="payment-amount-row">
                    <span class="payment-amount-label">Amount due:</span>
                    <span class="payment-amount-value">{{
                      formatCurrency(Math.round(booking.agreed_price * 1.2))
                    }}</span>
                  </div>
                  <button
                    v-if="booking.agreed_price"
                    class="paystack-btn"
                    @click="payWithPaystack"
                    :disabled="isPayingNow"
                  >
                    {{ isPayingNow ? "Processing..." : "Pay with Paystack" }}
                  </button>
                  <p v-else class="timeline-date">
                    Waiting for cost confirmation from Transplify agent
                  </p>
                  <p v-if="paymentError" class="payment-error-inline">
                    {{ paymentError }}
                  </p>
                </template>
                <template v-if="isPaymentConfirmed">
                  <p class="timeline-date">We have received your payment</p>
                  <p
                    v-if="booking.payment_reference || savedPaymentRef"
                    class="timeline-ref"
                  >
                    Ref: {{ booking.payment_reference || savedPaymentRef }}
                  </p>
                  <div
                    v-if="
                      booking.driver_name ||
                      savedDriverName ||
                      booking.driver_phone ||
                      savedDriverPhone
                    "
                    class="driver-contact-card"
                  >
                    <p class="driver-contact-title">Driver's Contact</p>
                    <p
                      v-if="booking.driver_name || savedDriverName"
                      class="driver-contact-name"
                    >
                      {{ booking.driver_name || savedDriverName }}
                    </p>
                    <p
                      v-if="booking.driver_phone || savedDriverPhone"
                      class="driver-phone-link"
                    >
                      {{ booking.driver_phone || savedDriverPhone }}
                    </p>
                    <p class="driver-phone-display">
                      Please call the driver to follow up on your trip
                    </p>
                  </div>
                </template>
              </div>
            </div>

            <!-- 4. End Trip -->
            <div class="timeline-item last">
              <div
                class="timeline-dot"
                :class="{ completed: isPaymentConfirmed }"
              ></div>
              <div class="timeline-content">
                <p
                  class="timeline-title"
                  :class="{ 'text-muted': !isPaymentConfirmed }"
                >
                  End Trip
                </p>
                <template v-if="isPaymentConfirmed">
                  <p class="timeline-date">
                    {{
                      isTripCompleted
                        ? "Trip has been completed"
                        : "The driver will ask you for this code to show that he has completed your trip"
                    }}
                  </p>
                  <div class="trip-code-card">
                    <p class="trip-code-label">Code</p>
                    <p class="trip-code-value">{{ tripCode }}</p>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div
          class="action-buttons"
          v-if="booking.status === 'awaiting_approval'"
        >
          <button class="btn-cancel" @click="showCancelConfirm = true">
            Cancel booking
          </button>
        </div>

        <!-- Cancel Confirmation Modal -->
        <div
          v-if="showCancelConfirm"
          class="modal-overlay"
          @click="showCancelConfirm = false"
        >
          <div class="cancel-modal" @click.stop>
            <h3>Cancel booking?</h3>
            <p>
              Are you sure you want to cancel this booking? This action cannot
              be undone.
            </p>
            <div class="modal-actions">
              <button class="btn-keep" @click="showCancelConfirm = false">
                Keep booking
              </button>
              <button class="btn-confirm-cancel" @click="cancelBooking">
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Nav -->
      <nav class="bottom-nav">
        <button class="nav-item" @click="navigateTo('/?tab=home')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <polyline
              points="9,22 9,12 15,12 15,22"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Home</span>
        </button>
        <button class="nav-item active" @click="navigateTo('/?tab=bookings')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Bookings</span>
        </button>
        <button class="nav-item" @click="navigateTo('/?tab=services')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect
              x="1"
              y="3"
              width="15"
              height="13"
              rx="2"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16 8h4l3 3v5h-7V8z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle
              cx="5.5"
              cy="18.5"
              r="2.5"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <circle
              cx="18.5"
              cy="18.5"
              r="2.5"
              stroke="currentColor"
              stroke-width="1.5"
            />
          </svg>
          <span>Services</span>
        </button>
        <button class="nav-item" @click="navigateTo('/?tab=profile')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

useHead({
  script: [{ src: "https://js.paystack.co/v1/inline.js", defer: true }],
});

const route = useRoute();
const supabase = useSupabaseClient();
const config = useRuntimeConfig();
const booking = ref(null);
const driverResponses = ref([]);
const isLoading = ref(true);
const errorMsg = ref("");
const showCancelConfirm = ref(false);
const isPayingNow = ref(false);
const paymentError = ref("");

// ── Computed ──────────────────────────────────────────────

// Persist payment state in localStorage so it survives page refresh
const bookingId = computed(() => route.params.id);
const storageKey = computed(() => `transplify_paid_${bookingId.value}`);

const loadSavedPayment = () => {
  try {
    const raw = localStorage.getItem(storageKey.value);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
};

const saved = loadSavedPayment();
const paymentLocked = ref(!!saved);
const savedPaymentRef = ref(saved?.ref || "");
const savedDriverName = ref(saved?.driverName || "");
const savedDriverPhone = ref(saved?.driverPhone || "");
const savedTripCode = ref(saved?.tripCode || "");

const isPaymentConfirmed = computed(() => {
  if (paymentLocked.value) return true;
  return booking.value?.payment_status === "paid";
});

const lockPayment = (data) => {
  paymentLocked.value = true;
  savedPaymentRef.value = data.payment_reference || savedPaymentRef.value;
  savedDriverName.value = data.driver_name || savedDriverName.value;
  savedDriverPhone.value = data.driver_phone || savedDriverPhone.value;
  savedTripCode.value = data.trip_code || savedTripCode.value;
  // Save to localStorage
  try {
    localStorage.setItem(
      storageKey.value,
      JSON.stringify({
        ref: savedPaymentRef.value,
        driverName: savedDriverName.value,
        driverPhone: savedDriverPhone.value,
        tripCode: savedTripCode.value,
      }),
    );
  } catch {}
  // Stop polling
  if (refreshInterval) {
    clearInterval(refreshInterval);
    refreshInterval = null;
  }
};

// Lock payment state whenever we detect it's paid
watch(
  () => booking.value?.payment_status,
  (status) => {
    if (status === "paid" && booking.value) {
      lockPayment(booking.value);
    }
  },
  { immediate: true },
);

const isDriverConfirmed = computed(
  () =>
    booking.value?.status === "approved" ||
    booking.value?.status === "confirmed" ||
    booking.value?.status === "completed",
);

const isTripCompleted = computed(() => booking.value?.status === "completed");

// Generate and persist a trip code if one doesn't exist
const tripCode = computed(
  () =>
    booking.value?.trip_code || savedTripCode.value || generatedTripCode.value,
);
const generatedTripCode = ref("");

watch(
  () => booking.value?.payment_status,
  async (status) => {
    if (
      status === "paid" &&
      booking.value &&
      !booking.value.trip_code &&
      !generatedTripCode.value
    ) {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      generatedTripCode.value = code;
      // Save to DB
      try {
        await supabase
          .from("bookings")
          .update({ trip_code: code })
          .eq("id", booking.value.id);
        booking.value = { ...booking.value, trip_code: code };
      } catch (e) {
        console.error("Failed to save trip code:", e);
      }
    }
  },
  { immediate: true },
);

// Get the accepted driver's info from driver_responses
const assignedDriver = computed(() => {
  const accepted = driverResponses.value.find((r) => r.status === "accepted");
  return accepted?.drivers || null;
});

// ── Actions ───────────────────────────────────────────────

const cancelBooking = async () => {
  try {
    await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", route.params.id);
    booking.value.status = "cancelled";
    showCancelConfirm.value = false;
  } catch (error) {
    console.error("Cancel error:", error);
  }
};

// Cache user email so we don't need async in the click handler
const cachedEmail = ref("");
watch(
  () => booking.value,
  async () => {
    if (!cachedEmail.value) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      cachedEmail.value = session?.user?.email || "";
    }
  },
  { immediate: true },
);

let paymentSucceeded = false;

const payWithPaystack = () => {
  paymentError.value = "";
  const paystackKey = config.public.paystackPublicKey;
  if (!paystackKey) {
    paymentError.value = "Payment is not configured. Please try again later.";
    return;
  }
  if (typeof window.PaystackPop === "undefined") {
    paymentError.value = "Payment system is loading. Please try again.";
    return;
  }
  if (!cachedEmail.value) {
    paymentError.value =
      "Could not get your email. Please refresh and try again.";
    return;
  }

  isPayingNow.value = true;
  paymentSucceeded = false;

  // Stop polling while Paystack popup is open
  if (refreshInterval) {
    clearInterval(refreshInterval);
    refreshInterval = null;
  }

  const agreedPrice = booking.value.agreed_price
    ? Math.round(booking.value.agreed_price * 1.2)
    : booking.value.fare_max || booking.value.estimated_fare;
  const amountInKobo = Math.round(agreedPrice * 100);

  try {
    const handler = window.PaystackPop.setup({
      key: paystackKey,
      email: cachedEmail.value,
      amount: amountInKobo,
      currency: "NGN",
      ref: `transplify-${Date.now()}-${Math.floor(Math.random() * 1000000)}`,
      callback: (response) => {
        if (paymentSucceeded) return;
        paymentSucceeded = true;
        // Lock payment immediately with what we have
        lockPayment({
          ...booking.value,
          payment_status: "paid",
          payment_reference: response.reference,
        });
        $fetch("/api/booking/pay", {
          method: "POST",
          body: {
            booking_id: booking.value.id,
            payment_reference: response.reference,
          },
        })
          .then((updated) => {
            booking.value = updated;
            lockPayment(updated); // Update saved details with full server data
          })
          .catch(() => {
            booking.value = {
              ...booking.value,
              payment_status: "paid",
              payment_reference: response.reference,
            };
          })
          .finally(() => {
            isPayingNow.value = false;
          });
      },
      onClose: () => {
        if (paymentSucceeded) return;
        // Refetch booking from DB in case payment went through
        setTimeout(async () => {
          if (!paymentSucceeded) {
            try {
              const { data } = await supabase
                .from("bookings")
                .select("*")
                .eq("id", booking.value.id)
                .single();
              if (data) booking.value = data;
            } catch (e) {
              console.error("Refetch error:", e);
            }
            isPayingNow.value = false;
          }
        }, 2000);
      },
    });
    handler.openIframe();
  } catch (e) {
    console.error("Paystack setup error:", e);
    paymentError.value = "Could not open payment. Please try again.";
    isPayingNow.value = false;
  }
};

// ── Fetching ──────────────────────────────────────────────

const fetchBooking = async (userId, silent = false) => {
  if (!silent) isLoading.value = true;
  errorMsg.value = "";
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", route.params.id)
      .eq("user_id", userId)
      .single();

    if (error) throw error;
    booking.value = data;
  } catch (error) {
    errorMsg.value = "Could not load booking details.";
    console.error("Error:", error);
  } finally {
    isLoading.value = false;
  }
};

// ── Formatters ────────────────────────────────────────────

const formatCurrency = (amount) => {
  if (!amount) return "---";
  return "\u20A6" + Number(amount).toLocaleString("en-NG");
};

const formatTime12 = (timeStr) => {
  if (!timeStr) return "-";
  const [hours, minutes] = timeStr.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
};

const formatDateLong = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr + "T00:00:00");
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const day = days[date.getDay()];
  const d = date.getDate();
  const suffix =
    d === 1 || d === 21 || d === 31
      ? "st"
      : d === 2 || d === 22
        ? "nd"
        : d === 3 || d === 23
          ? "rd"
          : "th";
  return `${day}, ${months[date.getMonth()]} ${d}${suffix} ${date.getFullYear()}`;
};

const formatDateTime = (isoStr) => {
  if (!isoStr) return "-";
  const date = new Date(isoStr);
  return `Today, ${date.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit", hour12: true })}`;
};

// ── Lifecycle ─────────────────────────────────────────────

let refreshInterval = null;

onMounted(async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const startPolling = (userId) => {
    fetchBooking(userId);
    refreshInterval = setInterval(() => fetchBooking(userId, true), 15000);
  };

  if (session?.user?.id) {
    startPolling(session.user.id);
  } else {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user?.id) {
        startPolling(session.user.id);
        subscription.unsubscribe();
      }
    });

    setTimeout(() => {
      if (!booking.value) {
        isLoading.value = false;
        subscription.unsubscribe();
        navigateTo("/login");
      }
    }, 3000);
  }
});

onUnmounted(() => {
  if (refreshInterval) clearInterval(refreshInterval);
});
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #f5f5f5;
}

.detail-container {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  min-height: 100vh;
  padding-bottom: 80px;
}

/* Header */
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 20px 16px;
  background: #113768;
  color: #fff;
}

.header-left {
  flex: 1;
}

.header-greeting {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
  color: #fff;
}

.header-back-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
}

/* Content */
.detail-content {
  padding: 0 20px;
}

.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: #999;
  font-size: 15px;
}

/* Trip Banner */
.trip-banner {
  background: #eef4ff;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 20px;
}

.trip-type-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-type-badge {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
  background: #fff;
  padding: 6px 14px;
  border-radius: 8px;
}

.trip-amount-section {
  text-align: right;
}

.trip-amount-label {
  font-size: 11px;
  color: #888;
  display: block;
}

.trip-amount-hash {
  font-size: 16px;
  font-weight: 700;
  color: #113768;
}

/* Trip Info */
.trip-info-section {
  margin-bottom: 20px;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}

.info-label {
  font-size: 11px;
  color: #999;
  margin: 0 0 2px;
}
.info-value {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0;
}

/* Route */
.route-section {
  margin-bottom: 20px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;
}

.route-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 4px 0;
}

.route-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 4px;
}

.route-dot.pickup {
  background: #22c55e;
}
.route-dot.dropoff {
  background: #3b82f6;
}

.route-text {
  font-size: 13px;
  color: #333;
  line-height: 1.4;
  flex: 1;
}

.route-line {
  width: 2px;
  height: 20px;
  background: #ddd;
  margin-left: 4px;
}

/* Section Divider */
.section-divider {
  height: 1px;
  background: #eee;
  margin: 0 0 20px;
}

/* Progress Section */
.progress-section {
  margin-bottom: 24px;
}

.section-heading {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 20px;
}

/* Timeline */
.timeline {
  padding-left: 4px;
}

.timeline-item {
  display: flex;
  position: relative;
  padding-bottom: 24px;
}

.timeline-item.last {
  padding-bottom: 0;
}

.timeline-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ddd;
  flex-shrink: 0;
  z-index: 2;
  margin-top: 2px;
}

.timeline-dot.completed {
  background: #22c55e;
}

.timeline-connector {
  position: absolute;
  left: 6px;
  top: 16px;
  width: 2px;
  height: calc(100% - 16px);
  background: #eee;
}

.connector-completed {
  background: #22c55e;
}

.timeline-content {
  margin-left: 14px;
  flex: 1;
}

.timeline-title {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 4px;
}

.timeline-title.text-muted {
  color: #ccc;
}

.timeline-date {
  font-size: 12px;
  color: #999;
  margin: 0;
  line-height: 1.4;
}

/* ── Driver Info Card ─────────────────────────────────── */

.timeline-ref {
  font-size: 11px;
  color: #aaa;
  margin: 4px 0 0;
  font-family: monospace;
}

.driver-info-card {
  background: #f0f7ff;
  border: 1px solid #d0e3ff;
  border-radius: 10px;
  padding: 12px;
  margin-top: 10px;
}

.driver-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0;
  padding: 5px 0;
}

.driver-info-row + .driver-info-row {
  border-top: 1px solid #e0ecff;
}

.driver-label {
  font-size: 12px;
  color: #888;
}

.driver-value {
  font-size: 13px;
  font-weight: 600;
  color: #113768;
}

.driver-phone {
  color: #ef9137;
  text-decoration: none;
}

/* ── Pay with Paystack Button ────────────────────────── */

.payment-amount-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.payment-amount-label {
  font-size: 13px;
  color: #666;
}

.payment-amount-value {
  font-size: 16px;
  font-weight: 800;
  color: #113768;
}

.paystack-btn {
  margin-top: 10px;
  padding: 12px 20px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: background 0.2s;
}

.paystack-btn:hover:not(:disabled) {
  background: #ef9137;
}

.paystack-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.driver-contact-card {
  background: #f0f7ff;
  border: 1px solid #d0e3ff;
  border-radius: 10px;
  padding: 12px 14px;
  margin-top: 10px;
}

.driver-contact-title {
  font-size: 11px;
  font-weight: 700;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 6px;
}

.driver-contact-name {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}

.driver-phone-link {
  font-size: 14px;
  font-weight: 600;
  color: #ef9137;
  text-decoration: none;
}

.driver-phone-display {
  font-size: 12px;
  font-weight: 600;
  color: #113768;
  text-decoration: none;
}

.payment-error-inline {
  font-size: 12px;
  color: #dc3545;
  margin: 6px 0 0;
}

/* ── Trip Code Card ──────────────────────────────────── */

.trip-code-card {
  background: #f0fdf4;
  border: 1.5px dashed #22c55e;
  border-radius: 12px;
  padding: 16px;
  margin-top: 10px;
  text-align: center;
}

.trip-code-label {
  font-size: 11px;
  color: #888;
  margin: 0 0 4px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.trip-code-value {
  font-size: 32px;
  font-weight: 800;
  color: #113768;
  margin: 0;
  letter-spacing: 6px;
  font-family: monospace;
}

.continue-btn {
  width: 100%;
  margin-top: 14px;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.continue-btn:hover {
  background: #ef9137;
}

/* Cancelled Notice */
.cancelled-notice {
  background: #fff3f3;
  border: 1px solid #f8d7da;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  margin-bottom: 20px;
}

.cancelled-notice p {
  color: #721c24;
  font-size: 14px;
  margin: 0;
}

/* Action Buttons */
.action-buttons {
  margin-bottom: 20px;
}

.btn-cancel {
  width: auto;
  padding: 8px 18px;
  background: transparent;
  color: #dc3545;
  border: 1.5px solid #dc3545;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #dc3545;
  color: white;
}

/* Cancel Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.cancel-modal {
  background: white;
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 360px;
  text-align: center;
}

.cancel-modal h3 {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.cancel-modal p {
  font-size: 14px;
  color: #666;
  margin: 0 0 24px;
  line-height: 1.5;
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-keep {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-keep:hover {
  background: #ef9137;
}

.btn-confirm-cancel {
  width: 100%;
  padding: 14px;
  background: transparent;
  color: #dc3545;
  border: 1.5px solid #dc3545;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-confirm-cancel:hover {
  background: #dc3545;
  color: white;
}

/* Bottom Nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 500px;
  background: #fff;
  border-top: 1px solid #eee;
  display: flex;
  padding: 8px 0;
  z-index: 100;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 8px 0;
  cursor: pointer;
  color: #999;
  font-size: 11px;
}

.nav-item.active {
  color: #113768;
}
</style>
