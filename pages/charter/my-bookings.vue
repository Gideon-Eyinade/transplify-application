<template>
  <div class="customer-app">
    <div class="app-container">
      <!-- ─── HOME TAB ─────────────────────────────────── -->
      <template v-if="bottomTab === 'home'">
        <header class="app-header">
          <div class="header-left">
            <img
              src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
              alt="Transplify"
              class="header-logo"
            />
            <div>
              <h2 class="header-greeting">
                {{ userName || "" }} Welcome to Transplify 👋
              </h2>

              <p class="header-sub">Where are you heading today?</p>
            </div>
          </div>
        </header>

        <div class="tab-content">
          <!-- Booking form -->
          <div class="booking-form-view">
            <p class="form-subtitle">
              Please provide accurate details for your booking request
            </p>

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
                    autocomplete="off"
                  />
                  <button
                    v-if="pickupSearch"
                    type="button"
                    class="clear-btn"
                    @click.stop="clearLocation('pickup')"
                  >
                    ✕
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
                  <div v-if="isSearching" class="inline-loading">
                    Searching...
                  </div>
                  <div
                    v-if="!isSearching && pickupSearch.length >= 5"
                    class="inline-suggestion-item use-typed"
                    @mousedown.prevent="useTypedAddress('pickup')"
                  >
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
                    v-for="(s, i) in locationSuggestions"
                    :key="i"
                    class="inline-suggestion-item"
                    @mousedown.prevent="selectLocation(s, 'pickup')"
                  >
                    <div class="suggestion-text">
                      <span class="suggestion-primary">{{
                        s.primaryText
                      }}</span>
                      <span class="suggestion-secondary">{{
                        s.secondaryText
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
                    autocomplete="off"
                  />
                  <button
                    v-if="dropoffSearch"
                    type="button"
                    class="clear-btn"
                    @click.stop="clearLocation('dropoff')"
                  >
                    ✕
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
                  <div v-if="isSearching" class="inline-loading">
                    Searching...
                  </div>
                  <div
                    v-if="!isSearching && dropoffSearch.length >= 5"
                    class="inline-suggestion-item use-typed"
                    @mousedown.prevent="useTypedAddress('dropoff')"
                  >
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
                    v-for="(s, i) in locationSuggestions"
                    :key="i"
                    class="inline-suggestion-item"
                    @mousedown.prevent="selectLocation(s, 'dropoff')"
                  >
                    <div class="suggestion-text">
                      <span class="suggestion-primary">{{
                        s.primaryText
                      }}</span>
                      <span class="suggestion-secondary">{{
                        s.secondaryText
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="datetime-grid">
              <div class="field-group">
                <label class="field-label">Departure Date</label>
                <input
                  type="date"
                  v-model="formData.departureDate"
                  :min="todayDate"
                  class="form-input"
                />
              </div>
              <div class="field-group">
                <label class="field-label">Departure Time</label>
                <input
                  type="time"
                  v-model="formData.departureTime"
                  class="form-input"
                />
              </div>
            </div>

            <div class="datetime-grid">
              <div class="field-group">
                <label class="field-label">Return Date</label>
                <input
                  type="date"
                  v-model="formData.returnDate"
                  :min="minReturnDate"
                  class="form-input"
                />
              </div>
              <div class="field-group">
                <label class="field-label">Return Time</label>
                <input
                  type="time"
                  v-model="formData.returnTime"
                  class="form-input"
                />
              </div>
            </div>

            <!-- Vehicle type cards -->
            <div class="vehicle-selector-section">
              <label class="field-label">Vehicle Type</label>
              <div class="vehicle-options">
                <div
                  v-for="v in vehicles"
                  :key="v.id"
                  class="vehicle-option"
                  :class="{
                    'vehicle-option--selected':
                      selectedVehicle && selectedVehicle.id === v.id,
                  }"
                  @click="selectVehicle(v)"
                >
                  <div class="vo-img">
                    <img :src="v.image" :alt="v.name" />
                  </div>
                  <div class="vo-info">
                    <div class="vo-top">
                      <h4 class="vo-name">{{ v.name }}</h4>
                      <span
                        v-if="selectedVehicle && selectedVehicle.id === v.id"
                        class="vo-check"
                        >✓</span
                      >
                    </div>
                    <p class="vo-capacity">{{ v.capacity }}</p>
                    <p class="vo-desc">{{ v.shortDesc }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="vehicles-row">
              <label class="field-label">No of Vehicles</label>
              <div class="counter-controls">
                <button
                  type="button"
                  class="counter-btn minus"
                  @click="
                    if (formData.numberOfVehicles > 1)
                      formData.numberOfVehicles--;
                  "
                >
                  −
                </button>
                <span class="counter-number">{{
                  formData.numberOfVehicles
                }}</span>
                <button
                  type="button"
                  class="counter-btn plus"
                  @click="formData.numberOfVehicles++"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Remove seats toggle -->
            <div class="toggle-row">
              <label class="field-label">Remove seats for logistics?</label>
              <p class="toggle-hint">
                Enable if you need seats removed and will follow the bus
                yourself
              </p>
              <div
                class="toggle-switch"
                @click="formData.removeSeats = !formData.removeSeats"
              >
                <div
                  class="toggle-track"
                  :class="{ 'toggle-active': formData.removeSeats }"
                >
                  <div class="toggle-thumb"></div>
                </div>
                <span class="toggle-label">{{
                  formData.removeSeats ? "Yes" : "No"
                }}</span>
              </div>
            </div>

            <!-- Additional notes -->
            <div class="field-group">
              <label class="field-label">Additional Comments</label>
              <textarea
                v-model="formData.notes"
                class="notes-input"
                placeholder="Any special requests or additional information..."
                rows="3"
              ></textarea>
            </div>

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
        </div>
      </template>

      <!-- ─── BOOKINGS TAB ───────────────────────────────── -->
      <template v-else-if="bottomTab === 'bookings'">
        <header class="app-header">
          <div class="header-left">
            <div>
              <h2 class="header-greeting">My Bookings</h2>

              <!--
              <p class="header-sub" v-if="userName">
                Welcome back, {{ userName }}
              </p>
              -->
            </div>
          </div>
        </header>

        <div class="tab-content">
          <div class="sub-tabs">
            <button
              :class="[
                'sub-tab',
                { 'sub-tab-active': bookingTab === 'upcoming' },
              ]"
              @click="bookingTab = 'upcoming'"
            >
              Upcoming
            </button>
            <button
              :class="[
                'sub-tab',
                { 'sub-tab-active': bookingTab === 'completed' },
              ]"
              @click="bookingTab = 'completed'"
            >
              Completed
            </button>
          </div>

          <div v-if="isLoading" class="empty-state">
            <p>Loading bookings...</p>
          </div>

          <div v-else-if="filteredBookings.length === 0" class="empty-state">
            <div class="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  stroke="#ccc"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <p>No {{ bookingTab }} bookings</p>
          </div>

          <div v-else class="booking-list">
            <div
              v-for="booking in filteredBookings"
              :key="booking.id"
              class="booking-card"
              @click="goToBooking(booking.id)"
            >
              <div class="card-header">
                <span class="card-type">Charter</span>
                <span :class="['card-status', `status-${booking.status}`]">{{
                  booking.status
                }}</span>
              </div>
              <div class="card-body">
                <div class="route-info">
                  <div class="route-row">
                    <span class="route-dot pickup"></span>
                    <span class="route-address">{{
                      truncate(booking.pickup_location, 40)
                    }}</span>
                  </div>
                  <div class="route-connector"></div>
                  <div class="route-row">
                    <span class="route-dot dropoff"></span>
                    <span class="route-address">{{
                      truncate(booking.dropoff_location, 40)
                    }}</span>
                  </div>
                </div>
                <div class="card-meta">
                  <span class="meta-label">{{ booking.vehicle_name }}</span>
                  <span class="meta-value">{{
                    formatDate(booking.departure_date)
                  }}</span>
                </div>
                <div
                  v-if="booking.confirmed_amount"
                  class="card-confirmed-amount"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    style="flex-shrink: 0"
                  >
                    <path
                      d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  Confirmed: {{ formatCurrency(booking.confirmed_amount) }}
                </div>
                <div
                  v-else-if="booking.fare_min && booking.fare_max"
                  class="card-fare-range"
                >
                  Est. {{ formatCurrency(booking.fare_min) }} –
                  {{ formatCurrency(booking.fare_max) }}
                </div>
              </div>
              <div class="card-footer">
                <span class="see-details">See details</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="#113768"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- ─── SERVICES TAB ──────────────────────────────── -->
      <template v-else-if="bottomTab === 'services'">
        <header class="app-header">
          <div class="header-left">
            <div>
              <h2 class="header-greeting">Our Services</h2>
              <p class="header-sub">Charter vehicles available to book</p>
            </div>
          </div>
        </header>

        <div class="tab-content">
          <div class="services-intro">
            <p>
              Charter provides professional vehicles for weddings, events,
              corporate functions, religious gatherings, tourism, and more.
            </p>
          </div>
          <div class="services-list">
            <div v-for="v in vehicles" :key="v.id" class="service-card">
              <div class="service-card-img">
                <img :src="v.image" :alt="v.name" />
              </div>
              <div class="service-card-body">
                <h3 class="service-card-name">{{ v.name }}</h3>
                <p class="service-card-desc">{{ v.description }}</p>
                <div class="service-card-footer">
                  <div>
                    <p class="price-from">Starting from</p>
                    <p class="price-amount">
                      ₦{{ v.price.toLocaleString("en-NG") }}
                    </p>
                  </div>
                  <button
                    class="service-book-btn"
                    @click="selectVehicleFromServices(v)"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- ─── PROFILE TAB ───────────────────────────────── -->
      <template v-else-if="bottomTab === 'profile'">
        <!-- Profile view -->
        <div v-if="!isEditing">
          <header class="app-header">
            <div class="header-left">
              <div>
                <h2 class="header-greeting">Profile</h2>
              </div>
            </div>
          </header>

          <div class="tab-content">
            <div class="user-info-section">
              <div class="avatar">
                <span>{{ initials }}</span>
              </div>
              <h3 class="user-name">{{ userName }}</h3>
              <p class="user-email">{{ userEmail }}</p>
            </div>

            <div class="menu-section">
              <p class="menu-section-title">Personal</p>
              <button class="menu-item" @click="startEditProfile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                    stroke="#113768"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                    stroke="#113768"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>Edit profile info</span>
                <svg
                  class="chevron"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="#999"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div class="menu-section">
              <p class="menu-section-title">Support & Info</p>
              <button
                class="menu-item"
                @click="window.open('https://wa.me/+2347068105824', '_blank')"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#113768"
                    stroke-width="1.5"
                  />
                  <path
                    d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
                    stroke="#113768"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <line
                    x1="12"
                    y1="17"
                    x2="12.01"
                    y2="17"
                    stroke="#113768"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
                <span>Help & Support</span>
                <svg
                  class="chevron"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="#999"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <button class="menu-item" @click="window.open('/faq', '_blank')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                    stroke="#113768"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <polyline
                    points="14,2 14,8 20,8"
                    stroke="#113768"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>FAQs</span>
                <svg
                  class="chevron"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="#999"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div class="menu-section">
              <button class="menu-item logout-item" @click="handleLogout">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"
                    stroke="#dc3545"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <polyline
                    points="16,17 21,12 16,7"
                    stroke="#dc3545"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <line
                    x1="21"
                    y1="12"
                    x2="9"
                    y2="12"
                    stroke="#dc3545"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Edit profile view -->
        <div v-else>
          <header class="app-header">
            <div class="header-left">
              <button class="back-small-btn" @click="isEditing = false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <div>
                <h2 class="header-greeting">Edit Profile</h2>
              </div>
            </div>
          </header>

          <div class="tab-content">
            <div class="edit-avatar-section">
              <div class="avatar avatar-large">
                <span>{{ initials }}</span>
              </div>
            </div>
            <div class="edit-form">
              <div class="field">
                <label>First name</label>
                <input
                  v-model="editForm.firstName"
                  type="text"
                  class="field-input"
                  placeholder="First name"
                />
              </div>
              <div class="field">
                <label>Surname</label>
                <input
                  v-model="editForm.surname"
                  type="text"
                  class="field-input"
                  placeholder="Surname"
                />
              </div>
              <div class="field">
                <label>Email address</label>
                <input
                  :value="userEmail"
                  type="email"
                  class="field-input field-disabled"
                  disabled
                />
              </div>
              <div class="field">
                <label>Phone number</label>
                <input
                  v-model="editForm.phone"
                  type="tel"
                  class="field-input"
                  placeholder="Enter phone number"
                />
              </div>
              <p v-if="saveError" class="error-msg">{{ saveError }}</p>
              <p v-if="saveSuccess" class="success-msg">{{ saveSuccess }}</p>
              <button
                class="save-btn"
                @click="saveProfile"
                :disabled="isSaving"
              >
                {{ isSaving ? "Saving..." : "Save Changes" }}
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- ─── BOTTOM NAV ─────────────────────────────────── -->
      <nav class="bottom-nav">
        <button
          :class="['nav-item', { active: bottomTab === 'home' }]"
          @click.stop="bottomTab = 'home'"
          type="button"
        >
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
        <button
          :class="['nav-item', { active: bottomTab === 'bookings' }]"
          @click.stop="switchToBookings"
          type="button"
        >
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
        <button
          :class="['nav-item', { active: bottomTab === 'services' }]"
          @click.stop="bottomTab = 'services'"
          type="button"
        >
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
        <button
          :class="['nav-item', { active: bottomTab === 'profile' }]"
          @click.stop="bottomTab = 'profile'"
          type="button"
        >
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

      <!-- ─── FARE ESTIMATE MODAL ────────────────────────── -->
      <div
        v-if="showEstimateModal"
        class="modal-overlay"
        @click="showEstimateModal = false"
      >
        <div class="estimate-modal" @click.stop>
          <button class="modal-close-btn" @click="showEstimateModal = false">
            ✕
          </button>
          <div class="estimate-header">
            <h3>Trip Fare</h3>
            <p class="estimate-subtitle">Based on your trip details</p>
          </div>
          <hr class="estimate-divider" />
          <div class="estimate-cost-section">
            <p class="estimate-cost-label">Estimated fare range</p>
            <h2 class="estimate-cost-value">
              {{ formatCurrency(fareMin) }} – {{ formatCurrency(fareMax) }}
            </h2>
          </div>
          <div class="estimate-route">
            <div class="route-item">
              <span class="route-dot pickup-dot"></span
              ><span class="route-text">{{ formData.pickupLocation }}</span>
            </div>
            <div class="route-line"></div>
            <div class="route-item">
              <span class="route-dot dropoff-dot"></span
              ><span class="route-text">{{ formData.dropoffLocation }}</span>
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
              <div class="detail-arrow">→</div>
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
                <p class="detail-value service-value">
                  {{ selectedVehicle?.name }}
                </p>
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
            <div v-if="formData.removeSeats" class="detail-row">
              <div class="detail-item" style="flex: 1">
                <p class="detail-label">Seats Removed</p>
                <p class="detail-value" style="color: #ef9137">
                  Yes — Logistics (self-accompanied)
                </p>
              </div>
            </div>
            <div v-if="formData.notes" class="detail-row">
              <div class="detail-item" style="flex: 1">
                <p class="detail-label">Additional Notes</p>
                <p class="detail-value" style="font-size: 13px; color: #666">
                  {{ formData.notes }}
                </p>
              </div>
            </div>
          </div>
          <p class="estimate-disclaimer">
            This fare range is in accordance with Transplify's fare estimate and
            may vary based on route conditions. The exact cost is subject to
            confirmation by a Transplify agent.
          </p>

          <div class="agent-confirm-notice">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              style="flex-shrink: 0; margin-top: 1px"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M12 8v4M12 16h.01"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <span
              >A Transplify agent will verify your booking and confirm the exact
              fare of your trip.</span
            >
          </div>

          <p v-if="paymentError" class="payment-error">{{ paymentError }}</p>

          <button
            class="submit-request-btn"
            @click="requestConfirmation"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? "Submitting..." : "Request Confirmation" }}
          </button>
          <button class="edit-trip-btn" @click="showEstimateModal = false">
            Edit trip details
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

const supabase = useSupabaseClient();
const route = useRoute();

// ── App state ──────────────────────────────────
const bottomTab = ref(
  ["home", "bookings", "services", "profile"].includes(route.query.tab)
    ? route.query.tab
    : "home",
);
const currentUser = ref(null);

const userName = computed(() => {
  const u = currentUser.value;
  if (!u) return "";
  const full = u.user_metadata?.full_name || u.user_metadata?.name || "";
  return full.split(" ")[0] || u.email?.split("@")[0] || "there";
});
const userEmail = computed(() => currentUser.value?.email || "");

// ── Vehicles data ──────────────────────────────
const vehicles = [
  {
    id: "coaster-bus",
    name: "Coaster Bus",
    capacity: "28 passengers",
    price: 100000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770553853/transplify/Coaster_ejip8h.png",
    shortDesc:
      "28 seats · AC · Great for corporate shuttles, retreats & long-distance trips.",
    description:
      "Spacious and reliable, the Coaster Bus is perfect for medium to large groups. With seating for up to 30 passengers, ideal for corporate events, staff shuttles, retreats, and long-distance trips.",
  },
  {
    id: "hiace-bus",
    name: "Hiace Bus",
    capacity: "14 passengers",
    price: 80000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554139/transplify/Hiace_n3wj6g.png",
    shortDesc:
      "14 seats · AC · Ideal for corporate outings, team events & family trips.",
    description:
      "A comfortable and spacious group travel experience. With seating for 14–15 passengers, suitable for corporate outings, team-building events, or family get-togethers.",
  },
  {
    id: "danfo-bus-18",
    name: "Danfo Bus 18 Seater",
    capacity: "18 passengers",
    price: 50000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    shortDesc:
      "18 seats · Ideal for medium-sized groups, events & corporate trips.",
    description:
      "The Danfo Bus 18 Seater is ideal for medium-sized groups needing comfortable, affordable transport for corporate events, school outings, and social functions.",
  },
  {
    id: "danfo-bus",
    name: "Danfo Bus 14 Seater",
    capacity: "14 passengers",
    price: 30000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    shortDesc:
      "14 seats · Affordable, budget-friendly for groups & any type of event.",
    description:
      "An affordable and versatile option for groups of up to 14 passengers. Perfect for corporate outings, team-building events, or family get-togethers.",
  },
  {
    id: "danfo-bus-7",
    name: "Danfo Bus 7 Seater (Korope)",
    capacity: "7 passengers",
    price: 20000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    shortDesc:
      "7 seats (Korope) · Budget-friendly for small groups & quick transfers.",
    description:
      "The Danfo Bus 7 Seater (Korope) (Korope) is our most compact and affordable option. Perfect for small groups, quick transfers, and short-distance travel.",
  },
];

// ── Home / Booking form ────────────────────────
const selectedVehicle = ref(null);

const selectVehicle = (v) => {
  selectedVehicle.value = v;
  formData.vehicleName = v.name;
};

const selectVehicleFromServices = (v) => {
  bottomTab.value = "home";
  selectVehicle(v);
};

const formData = reactive({
  vehicleName: "",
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
  removeSeats: false,
  notes: "",
});

const todayDate = computed(() => new Date().toISOString().split("T")[0]);
const minReturnDate = computed(() => formData.departureDate || todayDate.value);

const isFormValid = computed(
  () =>
    selectedVehicle.value &&
    formData.departureDate &&
    formData.departureTime &&
    formData.pickupLocation &&
    formData.dropoffLocation &&
    formData.returnDate &&
    formData.returnTime,
);

// Location search
const activeLocationField = ref("");
const pickupSearch = ref("");
const dropoffSearch = ref("");
const locationSuggestions = ref([]);
const isSearching = ref(false);
let searchTimeout = null;

const onLocationInput = (field) => {
  activeLocationField.value = field;
  const text = field === "pickup" ? pickupSearch.value : dropoffSearch.value;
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
  if (text.length < 2) {
    locationSuggestions.value = [];
    return;
  }
  searchTimeout = setTimeout(() => fetchSuggestions(text), 300);
};

const onLocationFocus = (field) => {
  activeLocationField.value = field;
  const text = field === "pickup" ? pickupSearch.value : dropoffSearch.value;
  if (text.length >= 2) fetchSuggestions(text);
};

const fetchSuggestions = async (q) => {
  isSearching.value = true;
  try {
    const data = await $fetch("/api/location-search", { params: { q } });
    locationSuggestions.value = data || [];
  } catch {
    locationSuggestions.value = [];
  } finally {
    isSearching.value = false;
  }
};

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

const useTypedAddress = async (field) => {
  const text = field === "pickup" ? pickupSearch.value : dropoffSearch.value;
  const nearest = locationSuggestions.value[0] || null;
  if (field === "pickup") {
    formData.pickupLocation = text;
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    formData.dropoffLocation = text;
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  activeLocationField.value = "";
  locationSuggestions.value = [];
  if (nearest?.place_id) {
    try {
      const details = await $fetch("/api/place-details", {
        params: { id: nearest.place_id },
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

const selectLocation = async (s, field) => {
  if (field === "pickup") {
    pickupSearch.value = s.fullAddress;
    formData.pickupLocation = s.fullAddress;
    formData.pickupLat = null;
    formData.pickupLng = null;
  } else {
    dropoffSearch.value = s.fullAddress;
    formData.dropoffLocation = s.fullAddress;
    formData.dropoffLat = null;
    formData.dropoffLng = null;
  }
  activeLocationField.value = "";
  locationSuggestions.value = [];
  if (s.place_id) {
    try {
      const details = await $fetch("/api/place-details", {
        params: { id: s.place_id },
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

// Fare estimation
const showEstimateModal = ref(false);
const estimatedFare = ref(0);
const fareMin = ref(0);
const fareMax = ref(0);
const isCalculatingFare = ref(false);
const isSubmitting = ref(false);
const paymentError = ref("");

const showFareEstimate = async () => {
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
  } catch {
    estimatedFare.value = 0;
    fareMin.value = 0;
    fareMax.value = 0;
  } finally {
    isCalculatingFare.value = false;
  }
  showEstimateModal.value = true;
};

const generateTripCode = () => {
  return String(Math.floor(1000 + Math.random() * 9000));
};

const config = useRuntimeConfig();

const requestConfirmation = async () => {
  paymentError.value = "";

  if (!currentUser.value?.id) {
    navigateTo("/login");
    return;
  }

  const tripCode = generateTripCode();
  isSubmitting.value = true;
  try {
    const booking = await $fetch("/api/bookings", {
      method: "POST",
      body: {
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
        remove_seats: formData.removeSeats,
        notes: formData.notes.trim() || null,
        user_id: currentUser.value.id,
        payment_status: "pending",
        trip_code: tripCode,
      },
    });
    showEstimateModal.value = false;
    selectedVehicle.value = null;
    window.location.href = `/charter/booking/${booking.id}`;
  } catch (e) {
    console.error("Booking save error:", e);
    const serverMsg =
      e?.data?.statusMessage ||
      e?.data?.message ||
      e?.statusMessage ||
      e?.message ||
      "";
    paymentError.value =
      serverMsg || "Could not submit your request. Please try again.";
  } finally {
    isSubmitting.value = false;
  }
};

// ── Bookings tab ───────────────────────────────
const isLoading = ref(false);
const bookingTab = ref("upcoming");
const bookings = ref([]);

const filteredBookings = computed(() => {
  if (bookingTab.value === "upcoming")
    return bookings.value.filter(
      (b) =>
        b.status === "awaiting_approval" ||
        b.status === "approved" ||
        b.status === "confirmed",
    );
  return bookings.value.filter(
    (b) => b.status === "completed" || b.status === "cancelled",
  );
});

const fetchBookings = async () => {
  if (!currentUser.value?.id) return;
  isLoading.value = true;
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("user_id", currentUser.value.id)
      .order("created_at", { ascending: false });
    if (error) throw error;
    bookings.value = data || [];
  } catch (e) {
    console.error("fetchBookings error:", e);
  } finally {
    isLoading.value = false;
  }
};

const goToBooking = (id) => {
  window.location.href = `/charter/booking/${id}`;
};

const switchToBookings = () => {
  bottomTab.value = "bookings";
  fetchBookings();
};

// ── Profile tab ────────────────────────────────
const isEditing = ref(false);
const isSaving = ref(false);
const saveError = ref("");
const saveSuccess = ref("");
const userNameFull = ref("");
const userPhone = ref("");

const editForm = reactive({ firstName: "", surname: "", phone: "" });

const initials = computed(() => {
  if (!userNameFull.value) return "?";
  const parts = userNameFull.value.trim().split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0][0]?.toUpperCase() || "?";
});

const loadUserData = (user) => {
  currentUser.value = user;
  const full =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "";
  userNameFull.value = full;
  userPhone.value = user.user_metadata?.phone || user.phone || "";
  const parts = full.trim().split(" ");
  editForm.firstName = parts[0] || "";
  editForm.surname = parts.slice(1).join(" ") || "";
  editForm.phone = userPhone.value;
  // Always fetch bookings on login/load
  fetchBookings();
};

const startEditProfile = () => {
  const parts = userNameFull.value.trim().split(" ");
  editForm.firstName = parts[0] || "";
  editForm.surname = parts.slice(1).join(" ") || "";
  editForm.phone = userPhone.value;
  isEditing.value = true;
};

const saveProfile = async () => {
  saveError.value = "";
  saveSuccess.value = "";
  if (!editForm.firstName.trim()) {
    saveError.value = "First name is required";
    return;
  }
  isSaving.value = true;
  try {
    const fullName = [editForm.firstName.trim(), editForm.surname.trim()]
      .filter(Boolean)
      .join(" ");
    await $fetch("/api/profile", {
      method: "PUT",
      body: {
        user_id: currentUser.value.id,
        full_name: fullName,
        phone: editForm.phone.trim(),
      },
    });
    userNameFull.value = fullName;
    userPhone.value = editForm.phone.trim();
    saveSuccess.value = "Profile updated successfully";
    await supabase.auth.refreshSession();
    setTimeout(() => {
      saveSuccess.value = "";
      isEditing.value = false;
    }, 1500);
  } catch (e) {
    saveError.value =
      e.data?.statusMessage || e.message || "Failed to update profile";
  } finally {
    isSaving.value = false;
  }
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigateTo("/");
};

// ── Formatters ─────────────────────────────────
const formatDate = (d) => {
  if (!d) return "-";
  return new Date(d + "T00:00:00").toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateDisplay = (d) => {
  if (!d) return "";
  const date = new Date(d + "T00:00:00");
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
  const s =
    day === 1 || day === 21 || day === 31
      ? "st"
      : day === 2 || day === 22
        ? "nd"
        : day === 3 || day === 23
          ? "rd"
          : "th";
  return `${day}${s} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

const formatTime12 = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

const formatCurrency = (n) =>
  n ? "₦" + Number(n).toLocaleString("en-NG") : "₦0";

const truncate = (s, len) =>
  !s ? "-" : s.length > len ? s.substring(0, len) + "..." : s;

// ── Mount ──────────────────────────────────────
onMounted(async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (session?.user) {
    loadUserData(session.user);
  } else {
    // Allow browsing without login — listen in case they log in later
    supabase.auth.onAuthStateChange((_, s) => {
      if (s?.user) {
        loadUserData(s.user);
      }
    });
  }
});
</script>

<style scoped>
.customer-app {
  min-height: 100vh;
  background: #f5f5f5;
}

.app-container {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  min-height: 100vh;
  padding-bottom: 72px;
  position: relative;
}

/* Header */
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
  background: #113768;
  color: #fff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-logo {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #fff;
  padding: 4px;
}

.header-greeting {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
  color: #fff;
}
.header-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.75);
  margin: 2px 0 0;
}

/* Tab content */
.tab-content {
  padding: 20px 20px 16px;
}

/* Vehicle type card selector */
.vehicle-selector-section {
  margin-bottom: 20px;
}

.vehicle-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 8px;
}

.vehicle-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  border: 1.5px solid #eee;
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
  min-width: 0;
}

.vehicle-option:hover {
  border-color: #ccc;
}

.vehicle-option--selected {
  border-color: #ef9137;
  background: #fffbf7;
}

.vo-img {
  width: 100%;
  height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 4px;
}

.vo-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.vo-info {
  width: 100%;
  min-width: 0;
  text-align: center;
}

.vo-top {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-bottom: 2px;
}

.vo-name {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.vo-check {
  color: #ef9137;
  font-size: 16px;
  font-weight: 700;
  flex-shrink: 0;
}

.vo-capacity {
  font-size: 11px;
  color: #888;
  margin: 0 0 3px;
}

.vo-desc {
  font-size: 12px;
  color: #666;
  margin: 0 0 4px;
  line-height: 1.4;
}

/* Booking form */
.back-small-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #113768;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}

.form-subtitle {
  font-size: 13px;
  color: #666;
  margin: 0 0 20px;
  line-height: 1.5;
}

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

.location-section {
  border: 1px solid #ddd;
  border-radius: 12px;
  margin-bottom: 16px;
  overflow: hidden;
}
.location-field {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #fff;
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
}
.location-input::placeholder {
  color: #aaa;
}
.clear-btn {
  background: transparent;
  border: none;
  color: #aaa;
  cursor: pointer;
  font-size: 12px;
  padding: 4px;
}
.clear-btn:hover {
  color: #e74c3c;
}

.inline-suggestions {
  background: #fff;
  border-top: 1px solid #eee;
  max-height: 200px;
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
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}
.inline-suggestion-item:hover {
  background: #f0f4ff;
}
.use-typed {
  border-bottom: 1px solid #eee;
  margin-bottom: 4px;
  padding-bottom: 12px;
}
.suggestion-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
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

/* Toggle row */
.toggle-row {
  margin-bottom: 20px;
}
.toggle-hint {
  font-size: 12px;
  color: #999;
  margin: 4px 0 10px;
}
.toggle-switch {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.toggle-track {
  width: 44px;
  height: 24px;
  background: #ddd;
  border-radius: 12px;
  position: relative;
  transition: background 0.25s;
}
.toggle-track.toggle-active {
  background: #ef9137;
}
.toggle-thumb {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.25s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}
.toggle-active .toggle-thumb {
  transform: translateX(20px);
}
.toggle-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

/* Notes input */
.notes-input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid #eee;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fafafa;
  resize: vertical;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.notes-input:focus {
  border-color: #113768;
  background: #fff;
}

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

/* Bookings tab */
.sub-tabs {
  display: flex;
  border-bottom: 1px solid #eee;
  margin: -4px -20px 16px;
  padding: 0 20px;
}
.sub-tab {
  flex: 1;
  padding: 14px 0;
  background: none;
  border: none;
  border-bottom: 2.5px solid transparent;
  font-size: 15px;
  font-weight: 500;
  color: #999;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s;
}
.sub-tab-active {
  color: #113768;
  border-bottom-color: #113768;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: #999;
  gap: 12px;
}
.empty-state p {
  font-size: 15px;
  margin: 0;
}
.empty-icon {
  opacity: 0.5;
}

.booking-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.booking-card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}
.booking-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.card-type {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
  background: #eef4ff;
  padding: 4px 12px;
  border-radius: 6px;
}
.card-status {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: capitalize;
}
.status-awaiting_approval {
  background: #fff3cd;
  color: #856404;
}
.status-approved {
  background: #e8d5f5;
  color: #6f42c1;
}
.status-confirmed {
  background: #cce5ff;
  color: #004085;
}
.status-completed {
  background: #d4edda;
  color: #155724;
}
.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.card-body {
  margin-bottom: 12px;
}
.route-info {
  margin-bottom: 12px;
}
.route-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 0;
}
.route-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.route-dot.pickup {
  background: #22c55e;
}
.route-dot.dropoff {
  background: #3b82f6;
}
.route-connector {
  width: 2px;
  height: 14px;
  background: #ddd;
  margin-left: 3px;
}
.route-address {
  font-size: 13px;
  color: #333;
  flex: 1;
}
.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.meta-label {
  font-size: 13px;
  font-weight: 600;
  color: #113768;
}
.meta-value {
  font-size: 12px;
  color: #888;
}
.card-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}
.see-details {
  font-size: 13px;
  font-weight: 600;
  color: #113768;
}

/* Services tab */
.services-intro {
  background: #eef4ff;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 20px;
}
.services-intro p {
  font-size: 13px;
  color: #113768;
  margin: 0;
  line-height: 1.6;
  font-style: italic;
}

.services-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.service-card {
  border: 1.5px solid #eee;
  border-radius: 14px;
  overflow: hidden;
}
.service-card-img {
  background: #f8f9fa;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}
.service-card-img img {
  max-height: 100%;
  object-fit: contain;
}
.service-card-body {
  padding: 16px;
}
.service-card-name {
  font-size: 16px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 6px;
}
.service-card-desc {
  font-size: 13px;
  color: #555;
  line-height: 1.5;
  margin: 0 0 14px;
}
.service-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.price-from {
  font-size: 11px;
  color: #888;
  margin: 0;
}
.price-amount {
  font-size: 18px;
  font-weight: 700;
  color: #ef9137;
  margin: 0;
}
.service-book-btn {
  background: #113768;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.service-book-btn:hover {
  background: #ef9137;
}

/* Profile tab */
.user-info-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}
.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #113768;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 12px;
}
.avatar-large {
  width: 88px;
  height: 88px;
  font-size: 32px;
}
.user-name {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 4px;
}
.user-email {
  font-size: 13px;
  color: #888;
  margin: 0;
}

.menu-section {
  padding: 16px 20px;
  border-bottom: 1px solid #f5f5f5;
}
.menu-section-title {
  font-size: 11px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 8px;
}
.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  background: none;
  border: none;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  font-size: 15px;
  color: #333;
  text-align: left;
}
.menu-item:last-child {
  border-bottom: none;
}
.menu-item .chevron {
  margin-left: auto;
}
.logout-item span {
  color: #dc3545;
}

.edit-avatar-section {
  display: flex;
  justify-content: center;
  padding: 24px 0 16px;
}
.edit-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.field label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}
.field-input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  background: #fff;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.field-input:focus {
  border-color: #113768;
}
.field-disabled {
  background: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}
.error-msg {
  font-size: 13px;
  color: #dc3545;
  text-align: center;
  margin: 0;
}
.success-msg {
  font-size: 13px;
  color: #155724;
  text-align: center;
  margin: 0;
}
.save-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: #113768;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 8px;
}
.save-btn:hover {
  background: #ef9137;
}
.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Bottom nav */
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
  transition: color 0.2s;
}
.nav-item.active {
  color: #113768;
}
.nav-item.active svg {
  stroke: #113768;
}

/* Fare estimate bottom sheet */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.estimate-modal {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px 24px 40px;
  position: relative;
  animation: slideUp 0.3s ease-out;
}
@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
.modal-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}
.modal-close-btn:hover {
  background: #f5f5f5;
  color: #333;
}
.estimate-header {
  margin-bottom: 16px;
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
}
.estimate-divider {
  border: none;
  border-top: 1px solid #eee;
  margin: 0 0 20px;
}
.estimate-cost-section {
  margin-bottom: 20px;
}
.estimate-cost-label {
  font-size: 13px;
  color: #999;
  margin: 0 0 4px;
}
.estimate-cost-value {
  font-size: 28px;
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
}
.detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0;
}
.detail-date {
  font-size: 12px;
  color: #666;
  margin: 0;
}
.detail-arrow {
  color: #113768;
  font-size: 14px;
  font-weight: bold;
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
.submit-request-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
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
}
.edit-trip-btn:hover {
  background: #f0f8ff;
}

.payment-error {
  font-size: 13px;
  color: #dc3545;
  text-align: center;
  margin: 8px 0;
}

.agent-confirm-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #e8f0fb;
  color: #113768;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 12px;
  border: 1px solid #b8d0f5;
}

.card-confirmed-amount {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #1a8c40;
  margin-top: 8px;
}

.card-fare-range {
  font-size: 12px;
  color: #888;
  margin-top: 6px;
}
</style>
