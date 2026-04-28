<template>
  <div class="page-wrapper">
    <div class="booking-card">
      <!-- Header -->
      <header class="booking-header">
        <div
          class="back-btn"
          @click="navigateTo('/charter')"
          style="cursor: pointer"
        >
          <svg
            width="24"
            height="24"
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
        </div>
        <h2 class="booking-title"></h2>
        <div class="header-spacer"></div>
      </header>

      <!-- Vehicle Info Banner -->
      <div class="vehicle-banner">
        <div class="banner-text">
          <p class="banner-label">You are booking Charter | Danfo Bus 14 Seater</p>
        </div>
        <div class="banner-image">
          <img
            src="https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png"
            alt="Danfo Bus"
            class="bus-img"
          />
        </div>
      </div>

      <!-- Form Subtitle -->
      <p class="form-subtitle">
        Please provide accurate details while booking your request
      </p>

      <!-- Departure Date & Time -->
      <div class="datetime-grid">
        <div class="field-group">
          <label class="field-label">Departure Date</label>
          <div class="input-wrapper">
            <input
              type="date"
              v-model="formData.departureDate"
              :min="todayDate"
              class="form-input"
            />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Departure Time</label>
          <div class="input-wrapper">
            <input
              type="time"
              v-model="formData.departureTime"
              class="form-input"
            />
          </div>
        </div>
      </div>

      <!-- Location -->
      <div class="location-section">
        <div class="location-field-wrapper">
          <div class="location-field">
            <span class="location-dot pickup-dot"></span>
            <input
              type="text"
              v-model="pickupSearch"
              @input="onLocationInput('pickup')"
              @focus="onLocationFocus('pickup')"
              placeholder="Pickup location"
              class="location-input"
            />
            <button
              v-if="pickupSearch"
              type="button"
              class="clear-btn"
              @click.stop="clearLocation('pickup')"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div
            v-if="
              activeLocationField === 'pickup' &&
              (locationSuggestions.length > 0 ||
                isSearching ||
                pickupSearch.length >= 5)
            "
            class="inline-suggestions"
          >
            <div v-if="isSearching" class="inline-loading">Searching...</div>
            <div
              v-if="!isSearching && pickupSearch.length >= 5"
              class="inline-suggestion-item use-typed-address"
              @mousedown.prevent="useTypedAddress('pickup')"
            >
              <i class="fas fa-keyboard"></i>
              <div class="suggestion-text">
                <span class="suggestion-primary"
                  >Use: "{{ pickupSearch }}"</span
                >
                <span class="suggestion-secondary"
                  >Use your typed address as-is</span
                >
              </div>
            </div>
            <div
              v-for="(suggestion, index) in locationSuggestions"
              :key="index"
              class="inline-suggestion-item"
              @mousedown.prevent="selectLocation(suggestion, 'pickup')"
            >
              <i class="fas fa-map-marker-alt"></i>
              <div class="suggestion-text">
                <span class="suggestion-primary">{{
                  suggestion.primaryText
                }}</span>
                <span class="suggestion-secondary">{{
                  suggestion.secondaryText
                }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="location-divider"></div>
        <div class="location-field-wrapper">
          <div class="location-field">
            <span class="location-dot dropoff-dot"></span>
            <input
              type="text"
              v-model="dropoffSearch"
              @input="onLocationInput('dropoff')"
              @focus="onLocationFocus('dropoff')"
              placeholder="Drop off destination"
              class="location-input"
            />
            <button
              v-if="dropoffSearch"
              type="button"
              class="clear-btn"
              @click.stop="clearLocation('dropoff')"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div
            v-if="
              activeLocationField === 'dropoff' &&
              (locationSuggestions.length > 0 ||
                isSearching ||
                dropoffSearch.length >= 5)
            "
            class="inline-suggestions"
          >
            <div v-if="isSearching" class="inline-loading">Searching...</div>
            <div
              v-if="!isSearching && dropoffSearch.length >= 5"
              class="inline-suggestion-item use-typed-address"
              @mousedown.prevent="useTypedAddress('dropoff')"
            >
              <i class="fas fa-keyboard"></i>
              <div class="suggestion-text">
                <span class="suggestion-primary"
                  >Use: "{{ dropoffSearch }}"</span
                >
                <span class="suggestion-secondary"
                  >Use your typed address as-is</span
                >
              </div>
            </div>
            <div
              v-for="(suggestion, index) in locationSuggestions"
              :key="index"
              class="inline-suggestion-item"
              @mousedown.prevent="selectLocation(suggestion, 'dropoff')"
            >
              <i class="fas fa-map-marker-alt"></i>
              <div class="suggestion-text">
                <span class="suggestion-primary">{{
                  suggestion.primaryText
                }}</span>
                <span class="suggestion-secondary">{{
                  suggestion.secondaryText
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Return Date & Time -->
      <div class="datetime-grid">
        <div class="field-group">
          <label class="field-label">Return Date</label>
          <div class="input-wrapper">
            <input
              type="date"
              v-model="formData.returnDate"
              :min="minReturnDate"
              class="form-input"
            />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Return Time</label>
          <div class="input-wrapper">
            <input
              type="time"
              v-model="formData.returnTime"
              class="form-input"
            />
          </div>
        </div>
      </div>

      <!-- No of Vehicles -->
      <div class="vehicles-row">
        <label class="field-label">No of Vehicles</label>
        <div class="counter-controls">
          <button
            type="button"
            class="counter-btn minus"
            @click="decrementVehicles"
          >
            −
          </button>
          <span class="counter-number">{{ formData.numberOfVehicles }}</span>
          <button
            type="button"
            class="counter-btn plus"
            @click="incrementVehicles"
          >
            +
          </button>
        </div>
      </div>

      <!-- Submit Button -->
      <button
        type="button"
        class="submit-btn"
        @click="showFareEstimate"
        :disabled="!isFormValid || isCalculatingFare"
        :class="{ 'submit-btn--disabled': !isFormValid }"
      >
        {{ isCalculatingFare ? "Calculating..." : "Submit my request" }}
      </button>
    </div>

    <!-- Trip Fare Modal -->
    <div
      v-if="showEstimateModal"
      class="modal-overlay"
      @click="closeEstimateModal"
    >
      <div class="estimate-modal" @click.stop>
        <button class="modal-close-btn" @click="closeEstimateModal">
          &times;
        </button>

        <div class="estimate-header">
          <h3>Trip Fare</h3>
          <p class="estimate-subtitle">Based on your trip details</p>
        </div>

        <div class="estimate-divider"></div>

        <div class="estimate-cost-section">
          <p class="estimate-cost-label">Estimated fare range</p>
          <h2 class="estimate-cost-value">
            {{ formatCurrency(fareMin) }} – {{ formatCurrency(fareMax) }}
          </h2>
        </div>

        <div class="estimate-route">
          <div class="route-item">
            <span class="route-dot pickup-dot"></span>
            <span class="route-text">{{ formData.pickupLocation }}</span>
          </div>
          <div class="route-line"></div>
          <div class="route-item">
            <span class="route-dot dropoff-dot"></span>
            <span class="route-text">{{ formData.dropoffLocation }}</span>
          </div>
        </div>

        <div class="estimate-details">
          <div class="detail-row">
            <div class="detail-item">
              <p class="detail-label">Takeoff</p>
              <p class="detail-value">
                {{ formatTime12(formData.departureTime) }}
              </p>
              <p class="detail-date">
                {{ formatDateDisplay(formData.departureDate) }}
              </p>
            </div>
            <div class="detail-arrow">
              <i class="fas fa-arrow-right"></i>
            </div>
            <div class="detail-item">
              <p class="detail-label">Return</p>
              <p class="detail-value">
                {{ formatTime12(formData.returnTime) }}
              </p>
              <p class="detail-date">
                {{ formatDateDisplay(formData.returnDate) }}
              </p>
            </div>
          </div>
          <div class="detail-row service-row">
            <div class="detail-item">
              <p class="detail-label">Service</p>
              <p class="detail-value service-value">Charter, Danfo 14 Seater</p>
            </div>
            <div class="detail-item">
              <p class="detail-label">No of Vehicles</p>
              <p class="detail-value">
                {{ formData.numberOfVehicles }} Bus{{
                  formData.numberOfVehicles > 1 ? "es" : ""
                }}
              </p>
            </div>
          </div>
        </div>

        <p class="estimate-disclaimer">
          This fare range is in accordance with Transplify's fare estimate and
          may vary based on route conditions. The exact cost is subject to
          confirmation by a Transplify agent.
        </p>

        <p v-if="paymentError" class="payment-error">{{ paymentError }}</p>

        <button
          class="submit-request-btn"
          @click="confirmBooking"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? "Processing..." : "Confirm Booking" }}
        </button>
        <button class="edit-trip-btn" @click="closeEstimateModal">
          Edit trip details
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

import { ref, reactive, computed } from "vue";

const formData = reactive({
  vehicleName: "Danfo Bus 14 Seater",
  price: "₦30,000.00",
  departureDate: "",
  departureTime: "",
  pickupLocation: "",
  pickupLat: null,
  pickupLng: null,
  dropoffLocation: "",
  dropoffLat: null,
  dropoffLng: null,
  returnDate: "",
  returnTime: "",
  numberOfVehicles: 1,
});

// Location inline search state
const activeLocationField = ref("");
const pickupSearch = ref("");
const dropoffSearch = ref("");
const locationSuggestions = ref([]);
const isSearching = ref(false);
let searchTimeout = null;

// Date constraints
const todayDate = computed(() => new Date().toISOString().split("T")[0]);
const minReturnDate = computed(() => formData.departureDate || todayDate.value);

// Estimate modal state
const showEstimateModal = ref(false);
const estimatedFare = ref(0);
const fareMin = ref(0);
const fareMax = ref(0);
const isCalculatingFare = ref(false);
const isSubmitting = ref(false);
const paymentError = ref("");
const user = useSupabaseUser();

const generateTripCode = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

// Vehicle counter
const incrementVehicles = () => {
  formData.numberOfVehicles++;
};
const decrementVehicles = () => {
  if (formData.numberOfVehicles > 1) formData.numberOfVehicles--;
};

// Computed property to check if form is valid
const isFormValid = computed(() => {
  return (
    formData.departureDate !== "" &&
    formData.departureTime !== "" &&
    formData.pickupLocation !== "" &&
    formData.dropoffLocation !== "" &&
    formData.returnDate !== "" &&
    formData.returnTime !== ""
  );
});

// Handle location input typing
const onLocationInput = (field) => {
  activeLocationField.value = field;
  const searchText =
    field === "pickup" ? pickupSearch.value : dropoffSearch.value;
  if (field === "pickup") {
    formData.pickupLocation = "";
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    formData.dropoffLocation = "";
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  if (searchTimeout) clearTimeout(searchTimeout);
  if (searchText.length < 2) {
    locationSuggestions.value = [];
    return;
  }
  searchTimeout = setTimeout(() => fetchSuggestions(searchText), 300);
};

// Handle location input focus
const onLocationFocus = (field) => {
  activeLocationField.value = field;
  const searchText =
    field === "pickup" ? pickupSearch.value : dropoffSearch.value;
  if (searchText.length >= 2) {
    fetchSuggestions(searchText);
  }
};

// Fetch suggestions from server API
const fetchSuggestions = async (searchText) => {
  isSearching.value = true;
  try {
    const data = await $fetch("/api/location-search", {
      params: { q: searchText },
    });
    locationSuggestions.value = (data || []).map((item) => ({
      place_id: item.place_id,
      fullAddress: item.fullAddress,
      primaryText: item.primaryText,
      secondaryText: item.secondaryText,
      lat: item.lat,
      lng: item.lng,
    }));
  } catch (error) {
    console.error("Error searching location:", error);
    locationSuggestions.value = [];
  } finally {
    isSearching.value = false;
  }
};

// Clear location
const clearLocation = (field) => {
  if (field === "pickup") {
    pickupSearch.value = "";
    formData.pickupLocation = "";
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    dropoffSearch.value = "";
    formData.dropoffLocation = "";
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  locationSuggestions.value = [];
};

// Use typed address as-is (fetch coords from nearest suggestion's place_id)
const useTypedAddress = async (field) => {
  const typedText =
    field === "pickup" ? pickupSearch.value : dropoffSearch.value;
  const nearestSuggestion = locationSuggestions.value[0] || null;
  if (field === "pickup") {
    formData.pickupLocation = typedText;
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    formData.dropoffLocation = typedText;
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  activeLocationField.value = "";
  locationSuggestions.value = [];
  if (nearestSuggestion?.place_id) {
    try {
      const details = await $fetch("/api/place-details", {
        params: { id: nearestSuggestion.place_id },
      });
      if (field === "pickup") {
        formData.pickupLat = details.lat;
        formData.pickupLng = details.lng;
      } else {
        formData.dropoffLat = details.lat;
        formData.dropoffLng = details.lng;
      }
    } catch (e) {}
  }
};

// Select location from suggestions
const selectLocation = async (suggestion, field) => {
  if (field === "pickup") {
    pickupSearch.value = suggestion.fullAddress;
    formData.pickupLocation = suggestion.fullAddress;
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    dropoffSearch.value = suggestion.fullAddress;
    formData.dropoffLocation = suggestion.fullAddress;
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  activeLocationField.value = "";
  locationSuggestions.value = [];
  if (suggestion.place_id) {
    try {
      const details = await $fetch("/api/place-details", {
        params: { id: suggestion.place_id },
      });
      if (field === "pickup") {
        formData.pickupLat = details.lat;
        formData.pickupLng = details.lng;
      } else {
        formData.dropoffLat = details.lat;
        formData.dropoffLng = details.lng;
      }
    } catch (e) {}
  }
};

// Format currency
const formatCurrency = (amount) => {
  if (!amount) return "₦0";
  return "₦" + amount.toLocaleString("en-NG");
};

// Format date for display
const formatDateDisplay = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  const day = date.getDate();
  const months = [
    "Jan.",
    "Feb.",
    "Mar.",
    "Apr.",
    "May",
    "Jun.",
    "Jul.",
    "Aug.",
    "Sept.",
    "Oct.",
    "Nov.",
    "Dec.",
  ];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const suffix =
    day === 1 || day === 21 || day === 31
      ? "st"
      : day === 2 || day === 22
        ? "nd"
        : day === 3 || day === 23
          ? "rd"
          : "th";
  return `${day}${suffix} ${month} ${year}`;
};

// Format time to 12-hour
const formatTime12 = (timeStr) => {
  if (!timeStr) return "";
  const [hours, minutes] = timeStr.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")}${period}`;
};

// Fare estimation via API
const fetchFareEstimate = async () => {
  if (!formData.pickupLat || !formData.dropoffLat) return;
  isCalculatingFare.value = true;
  try {
    const data = await $fetch("/api/estimate-fare", {
      method: "POST",
      body: {
        vehicleType: formData.vehicleName,
        pickupLat: formData.pickupLat,
        pickupLng: formData.pickupLng,
        dropoffLat: formData.dropoffLat,
        dropoffLng: formData.dropoffLng,
        departureDate: formData.departureDate,
        returnDate: formData.returnDate,
        numberOfVehicles: formData.numberOfVehicles,
      },
    });
    estimatedFare.value = data.estimatedFare;
    fareMin.value = data.fareMin;
    fareMax.value = data.fareMax;
  } catch (error) {
    console.error("Error fetching fare estimate:", error);
    estimatedFare.value = 0;
    fareMin.value = 0;
    fareMax.value = 0;
  } finally {
    isCalculatingFare.value = false;
  }
};

const showFareEstimate = async () => {
  await fetchFareEstimate();
  showEstimateModal.value = true;
};

const closeEstimateModal = () => {
  showEstimateModal.value = false;
};

const buildBookingBody = () => ({
  vehicle_name: formData.vehicleName,
  estimated_fare: estimatedFare.value,
  fare_min: fareMin.value,
  fare_max: fareMax.value,
  departure_date: formData.departureDate,
  departure_time: formData.departureTime,
  pickup_location: formData.pickupLocation,
  pickup_lat: formData.pickupLat,
  pickup_lng: formData.pickupLng,
  dropoff_location: formData.dropoffLocation,
  dropoff_lat: formData.dropoffLat,
  dropoff_lng: formData.dropoffLng,
  return_date: formData.returnDate,
  return_time: formData.returnTime,
  number_of_vehicles: formData.numberOfVehicles,
});

const confirmBooking = async () => {
  paymentError.value = "";

  if (!user.value?.id) {
    const bookingBody = buildBookingBody();
    localStorage.setItem("pendingBooking", JSON.stringify(bookingBody));
    navigateTo("/charter/login");
    return;
  }

  isSubmitting.value = true;
  const tripCode = generateTripCode();

  try {
    const booking = await $fetch("/api/bookings", {
      method: "POST",
      body: {
        ...buildBookingBody(),
        user_id: user.value.id,
        payment_status: "pending",
        trip_code: tripCode,
      },
    });
    closeEstimateModal();
    window.location.href = `/charter/booking/${booking.id}`;
  } catch (e) {
    console.error("Booking save error:", e);
    paymentError.value = "Failed to create booking. Please try again.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 80px 16px 40px;
}

.booking-card {
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px;
  padding: 20px 24px 32px;
}

/* Header */
.booking-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.back-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f5f5f5;
  color: #113768;
  flex-shrink: 0;
  transition: background 0.2s;
}

.back-btn:hover {
  background: #e0e0e0;
}

.booking-title {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  text-align: center;
  flex: 1;
}

.header-spacer {
  width: 36px;
  flex-shrink: 0;
}

/* Vehicle Banner */
.vehicle-banner {
  background: #eef4ff;
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.banner-label {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0;
  width: auto;
}

.banner-image {
  width: 100px;
  flex-shrink: 0;
}

.banner-image img {
  width: 100%;
  object-fit: contain;
}

.bus-img {
  mix-blend-mode: screen;
}

/* Subtitle */
.form-subtitle {
  font-size: 13px;
  color: #666;
  margin: 0 0 20px;
  line-height: 1.5;
  width: 100%;
}

/* Date/Time Grid */
.datetime-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 13px;
  font-weight: 500;
  color: #113768;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  height: 48px;
  padding: 0 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  color: #113768;
  background: #fff;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: #113768;
}

/* Location Section */
.location-section {
  border: 1px solid #ddd;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
}

.location-field {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 14px;
  cursor: pointer;
  background: #fff;
  transition: background 0.15s;
  position: relative;
}

.location-field:hover {
  background: #f9f9f9;
}

.location-divider {
  height: 1px;
  background: #eee;
  margin: 0 14px;
}

.location-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.pickup-dot {
  background: #22c55e;
}
.dropoff-dot {
  background: #3b82f6;
}

.location-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #113768;
  background: transparent;
  cursor: pointer;
  min-width: 0;
}

.location-input::placeholder {
  color: #aaa;
}

.clear-btn {
  background: transparent;
  border: none;
  color: #aaa;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.clear-btn:hover {
  color: #e74c3c;
  background: transparent;
}

/* Vehicles Row */
.vehicles-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding: 4px 0;
}

.counter-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.counter-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  transition: background 0.2s;
}

.counter-btn.minus {
  background: #e0e0e0;
  color: #333;
}
.counter-btn.minus:hover {
  background: #ccc;
}
.counter-btn.plus {
  background: #113768;
  color: white;
}
.counter-btn.plus:hover {
  background: #ef9137;
}

.counter-number {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  min-width: 24px;
  text-align: center;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 16px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background: #ef9137;
}

.submit-btn--disabled {
  background: #ccc !important;
  cursor: not-allowed !important;
}

/* Modal Overlay */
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

/* Estimate Modal */
.estimate-modal {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 460px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  position: relative;
}

.modal-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  padding: 0;
  transition: background 0.2s;
}

.modal-close-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.estimate-header {
  margin-bottom: 16px;
  padding-right: 40px;
}

.estimate-header h3 {
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}

.estimate-subtitle {
  font-size: 13px;
  color: #999;
  margin: 0;
  width: 100%;
}

.estimate-divider {
  height: 1px;
  background: #eee;
  margin: 0 0 20px;
}

.estimate-cost-section {
  margin-bottom: 20px;
}

.estimate-cost-label {
  font-size: 13px;
  color: #999;
  margin: 0 0 4px;
  width: 100%;
}

.estimate-cost-value {
  font-size: 32px;
  font-weight: 800;
  color: #113768;
  margin: 0;
}

.estimate-route {
  margin-bottom: 20px;
}

.route-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
}

.route-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.route-text {
  font-size: 14px;
  color: #333;
  flex: 1;
}

.route-line {
  width: 2px;
  height: 20px;
  background: #ddd;
  margin-left: 4px;
}

.estimate-details {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.detail-row + .detail-row {
  border-top: 1px solid #eee;
}

.detail-item {
  flex: 1;
}

.detail-label {
  font-size: 12px;
  color: #999;
  margin: 0 0 2px;
  width: 100%;
}

.detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0;
  width: 100%;
}

.detail-date {
  font-size: 12px;
  color: #666;
  margin: 0;
  width: 100%;
}

.detail-arrow {
  color: #113768;
  font-size: 14px;
}

.service-value {
  color: #ef9137 !important;
}

.estimate-disclaimer {
  font-size: 12px;
  color: #999;
  text-align: center;
  margin-bottom: 20px;
  font-style: italic;
  width: 100%;
}

.payment-error {
  font-size: 13px;
  color: #dc3545;
  text-align: center;
  margin: 0 0 12px;
  width: 100%;
}

.submit-request-btn {
  width: 100%;
  padding: 16px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 10px;
  transition: background 0.2s;
}

.submit-request-btn:hover {
  background: #ef9137;
}

.edit-trip-btn {
  width: 100%;
  padding: 14px;
  background: transparent;
  color: #113768;
  border: 1.5px solid #113768;
  border-radius: 12px;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.2s;
}

.edit-trip-btn:hover {
  background: #f0f8ff;
}

/* Inline Location Suggestions */
.location-field-wrapper {
  position: relative;
}

.inline-suggestions {
  background: #fff;
  border-top: 1px solid #eee;
  max-height: 220px;
  overflow-y: auto;
  padding: 6px 14px 10px;
}

.inline-loading {
  font-size: 13px;
  color: #999;
  padding: 8px 0;
  text-align: center;
}

.inline-suggestion-item {
  padding: 10px 10px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  transition: background 0.15s;
  font-size: 13px;
  color: #113768;
}

.inline-suggestion-item:hover {
  background: #f0f4ff;
}

.inline-suggestion-item i {
  font-size: 14px;
  color: #ef9137;
  flex-shrink: 0;
  margin-top: 2px;
}

.suggestion-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
}

.suggestion-primary {
  font-size: 13px;
  font-weight: 500;
  color: #113768;
}

.suggestion-secondary {
  font-size: 11px;
  color: #888;
}

.use-typed-address {
  border-bottom: 1px solid #eee;
  margin-bottom: 4px;
  padding-bottom: 12px;
}
.use-typed-address i {
  color: #113768;
}
.use-typed-address .suggestion-primary {
  color: #113768;
  font-weight: 600;
}

@media (max-width: 600px) {
  .page-wrapper {
    padding: 70px 12px 32px;
  }
  .booking-card {
    padding: 16px 16px 28px;
  }
  .datetime-grid {
    gap: 10px;
  }
}
</style>
