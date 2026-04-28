<template>
  <div class="admin-container">
    <!-- Page Toast -->
    <transition name="toast-fade">
      <div
        v-if="pageToast.show"
        :class="['page-toast', `page-toast--${pageToast.type}`]"
      >
        {{ pageToast.message }}
      </div>
    </transition>

    <!-- Password Gate -->
    <div v-if="!isAuthenticated" class="auth-gate">
      <div class="auth-card">
        <img
          src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
          alt="Transplify"
          class="auth-logo"
        />
        <h2>Admin Access</h2>
        <p>Enter the admin password to view booking requests.</p>
        <form @submit.prevent="authenticate">
          <div class="password-wrapper">
            <input
              :type="showAdminPassword ? 'text' : 'password'"
              v-model="password"
              placeholder="Enter password"
              class="auth-input"
            />
            <button
              type="button"
              class="toggle-password"
              @click="showAdminPassword = !showAdminPassword"
            >
              <svg
                v-if="!showAdminPassword"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            </button>
          </div>
          <p v-if="authError" class="auth-error">{{ authError }}</p>
          <button type="submit" class="auth-btn" :disabled="isLoading">
            {{ isLoading ? "Verifying..." : "Enter" }}
          </button>
        </form>
      </div>
    </div>

    <!-- Admin Dashboard -->
    <div v-else class="dashboard">
      <!-- Sidebar Navigation -->
      <div class="sidebar">
        <div class="logo-area">
          <img
            src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
            alt="Transplify"
            class="sidebar-logo"
          />
          <h2>
            <span class="logo-brand">Transplify</span>
            <span class="logo-sub">Admin</span>
          </h2>
        </div>

        <nav class="sidebar-nav">
          <button
            :class="['nav-item', { 'nav-active': activeTab === 'bookings' }]"
            @click="activeTab = 'bookings'"
          >
            <span class="nav-icon">📋</span>
            <span class="nav-label">Bookings</span>
          </button>
          <button
            :class="['nav-item', { 'nav-active': activeTab === 'users' }]"
            @click="switchToUsers"
          >
            <span class="nav-icon">👥</span>
            <span class="nav-label">Users</span>
          </button>
          <button
            :class="['nav-item', { 'nav-active': activeTab === 'drivers' }]"
            @click="switchToDrivers"
          >
            <span class="nav-icon">🚗</span>
            <span class="nav-label">Drivers</span>
          </button>
          <button
            :class="['nav-item', { 'nav-active': activeTab === 'responses' }]"
            @click="switchToResponses"
          >
            <span class="nav-icon">💬</span>
            <span class="nav-label">Responses</span>
          </button>
          <button
            :class="['nav-item', { 'nav-active': activeTab === 'event-activity' }]"
            @click="switchToEventActivity"
          >
            <span class="nav-icon">🚌</span>
            <span class="nav-label">Event Activity</span>
          </button>
        </nav>
      </div>

      <!-- Main Content Area -->
      <div class="content-area">
        <div v-if="activeTab === 'bookings'">
          <div class="dashboard-header">
            <div>
              <h1>Booking Requests</h1>
              <p class="booking-count">{{ bookings.length }} total bookings</p>
            </div>
            <div style="display: flex; gap: 10px; align-items: center">
              <button class="add-driver-btn" @click="openAddBookingModal">
                + Add Booking
              </button>
              <button
                class="refresh-btn"
                @click="fetchBookings"
                :disabled="isLoading"
              >
                {{ isLoading ? "Loading..." : "Refresh" }}
              </button>
            </div>
          </div>

          <!-- Bookings Filter Bar -->
          <div class="filter-bar">
            <div class="filter-group">
              <label class="filter-label">From Date</label>
              <input
                type="date"
                v-model="filterDateFrom"
                class="filter-input"
              />
            </div>
            <div class="filter-group">
              <label class="filter-label">To Date</label>
              <input type="date" v-model="filterDateTo" class="filter-input" />
            </div>
            <div class="filter-group">
              <label class="filter-label">Bus Type</label>
              <select v-model="filterBusType" class="filter-input">
                <option value="">All Types</option>
                <option v-for="vt in uniqueVehicleTypes" :key="vt" :value="vt">
                  {{ vt }}
                </option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Status</label>
              <select v-model="filterStatus" class="filter-input">
                <option value="">All Statuses</option>
                <option value="awaiting_approval">Awaiting Approval</option>
                <option value="approved">Approved</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="filter-label">Driver</label>
              <select v-model="filterDriverAssigned" class="filter-input">
                <option value="">All</option>
                <option value="assigned">Driver Assigned</option>
                <option value="unassigned">No Driver</option>
              </select>
            </div>
            <button class="clear-filter-btn" @click="clearBookingFilters">
              Clear
            </button>
          </div>

          <div v-if="isLoading && bookings.length === 0" class="loading-state">
            Loading bookings...
          </div>

          <div v-else-if="bookings.length === 0" class="empty-state">
            No booking requests yet.
          </div>

          <div v-else-if="filteredBookings.length === 0" class="empty-state">
            No bookings match your filters.
          </div>

          <div v-else class="bookings-table-wrapper">
            <table class="bookings-table">
              <thead>
                <tr>
                  <th>Created</th>
                  <th>Vehicle</th>
                  <th>Fare Range</th>
                  <th>Departure</th>
                  <th>Return</th>
                  <th>Vehicles</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="booking in filteredBookings" :key="booking.id">
                  <td class="date-cell">
                    {{ formatDateTime(booking.created_at) }}
                  </td>
                  <td>
                    <span class="vehicle-badge">{{
                      booking.vehicle_name
                    }}</span>
                  </td>
                  <td class="fare-cell">
                    <div v-if="booking.fare_min && booking.fare_max">
                      {{ formatCurrency(booking.fare_min) }} —
                      {{ formatCurrency(booking.fare_max) }}
                    </div>
                    <div v-else>
                      {{ formatCurrency(booking.estimated_fare) }}
                    </div>
                  </td>
                  <td>
                    <div>{{ formatDate(booking.departure_date) }}</div>
                    <small class="text-muted">{{
                      formatTime12(booking.departure_time)
                    }}</small>
                  </td>
                  <td>
                    <div>{{ formatDate(booking.return_date) }}</div>
                    <small class="text-muted">{{
                      formatTime12(booking.return_time)
                    }}</small>
                  </td>
                  <td class="center">{{ booking.number_of_vehicles }}</td>
                  <td>
                    <span :class="['status-badge', `status-${booking.status}`]">
                      {{ booking.status }}
                    </span>
                  </td>
                  <td>
                    <button
                      class="view-btn"
                      @click="openBookingDetailsModal(booking)"
                    >
                      View More
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Drivers Tab -->
        <div v-if="activeTab === 'drivers'">
          <div class="dashboard-header">
            <div>
              <h1>Drivers</h1>
              <p class="booking-count">
                {{ drivers.length }} registered drivers
              </p>
            </div>
            <div
              style="
                display: flex;
                gap: 10px;
                align-items: center;
                margin-left: auto;
              "
            >
              <button class="add-driver-btn" @click="openAddDriverModal">
                + Add Driver
              </button>
            </div>
          </div>

          <!-- Driver Bus Type Filter -->
          <div class="filter-bar" style="margin-bottom: 20px">
            <div class="filter-group">
              <label class="filter-label">Bus Type</label>
              <select v-model="filterDriverBusType" class="filter-input">
                <option value="">All Types</option>
                <option
                  v-for="st in uniqueDriverServiceTypes"
                  :key="st"
                  :value="st"
                >
                  {{ st }}
                </option>
              </select>
            </div>
            <button class="clear-filter-btn" @click="filterDriverBusType = ''">
              Clear
            </button>
          </div>

          <div
            v-if="isLoadingDrivers && drivers.length === 0"
            class="loading-state"
          >
            Loading drivers...
          </div>
          <div v-else-if="drivers.length === 0" class="empty-state">
            No drivers registered yet.
          </div>
          <div v-else-if="filteredDrivers.length === 0" class="empty-state">
            No drivers match the selected bus type.
          </div>

          <div v-else class="bookings-table-wrapper">
            <table class="bookings-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone(s)</th>
                  <th>Email</th>
                  <th>Service Types</th>
                  <th>Vehicle</th>
                  <th>Status</th>
                  <th>Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="driver in filteredDrivers" :key="driver.id">
                  <td>{{ driver.full_name }}</td>
                  <td>
                    <div v-if="driver.phone">
                      <div v-for="(p, i) in driver.phone.split(',')" :key="i" style="white-space:nowrap;">{{ p.trim() }}</div>
                    </div>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td>{{ driver.email || "-" }}</td>
                  <td>
                    <span
                      class="vehicle-badge"
                      v-for="st in driver.service_types"
                      :key="st"
                      style="margin-right: 4px"
                      >{{ st }}</span
                    >
                  </td>
                  <td>
                    <div v-if="driver.vehicle_description">
                      {{ driver.vehicle_description }}
                    </div>
                    <small v-if="driver.vehicle_plate" class="text-muted">{{
                      driver.vehicle_plate
                    }}</small>
                    <span
                      v-if="
                        !driver.vehicle_description && !driver.vehicle_plate
                      "
                      class="text-muted"
                      >-</span
                    >
                  </td>
                  <td>
                    <span
                      :class="[
                        'status-badge',
                        driver.is_active
                          ? 'status-confirmed'
                          : 'status-cancelled',
                      ]"
                    >
                      {{ driver.is_active ? "Active" : "Inactive" }}
                    </span>
                  </td>
                  <td class="date-cell">
                    {{ formatDateTime(driver.created_at) }}
                  </td>
                  <td>
                    <div class="action-menu-wrapper">
                      <button class="dots-btn" @click.stop="toggleDriverMenu(driver.id)">
                        <span></span><span></span><span></span>
                      </button>
                      <div v-if="openDriverMenuId === driver.id" class="action-dropdown" @click.stop>
                        <button class="action-dropdown-item" @click="openEditDriverModal(driver); openDriverMenuId = null">
                          ✏️ Edit
                        </button>
                        <button class="action-dropdown-item action-dropdown-delete" @click="confirmDeleteDriver(driver); openDriverMenuId = null">
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Driver Responses Tab -->
        <div v-if="activeTab === 'responses'">
          <div class="dashboard-header">
            <div>
              <h1>Driver Responses</h1>
              <p class="booking-count">
                {{ driverResponses.length }} total responses
              </p>
            </div>
            <button
              class="refresh-btn"
              @click="fetchDriverResponses"
              :disabled="isLoadingResponses"
            >
              {{ isLoadingResponses ? "Loading..." : "Refresh" }}
            </button>
          </div>

          <div
            v-if="isLoadingResponses && driverResponses.length === 0"
            class="loading-state"
          >
            Loading responses...
          </div>
          <div v-else-if="driverResponses.length === 0" class="empty-state">
            No driver responses yet.
          </div>

          <div v-else class="bookings-table-wrapper">
            <table class="bookings-table">
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>Booking Vehicle</th>
                  <th>Route</th>
                  <th>Fare Range</th>
                  <th>Response</th>
                  <th>Proposed Price</th>
                  <th>Note</th>
                  <th>Responded</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="resp in driverResponses" :key="resp.id">
                  <td>
                    <div>{{ resp.drivers?.full_name || "Unknown" }}</div>
                    <small class="text-muted">{{
                      resp.drivers?.phone || ""
                    }}</small>
                  </td>
                  <td>
                    <span class="vehicle-badge">{{
                      resp.bookings?.vehicle_name || "-"
                    }}</span>
                  </td>
                  <td class="location-cell">
                    <div>{{ resp.bookings?.pickup_location || "-" }}</div>
                    <small class="text-muted"
                      >→ {{ resp.bookings?.dropoff_location || "-" }}</small
                    >
                  </td>
                  <td class="fare-cell">
                    <span v-if="resp.bookings?.fare_min"
                      >{{ formatCurrency(resp.bookings.fare_min) }} —
                      {{ formatCurrency(resp.bookings.fare_max) }}</span
                    >
                    <span v-else>{{
                      formatCurrency(resp.bookings?.estimated_fare)
                    }}</span>
                  </td>
                  <td>
                    <span
                      :class="['status-badge', `response-${resp.status}`]"
                      >{{ resp.status }}</span
                    >
                  </td>
                  <td class="fare-cell">
                    {{
                      resp.proposed_price
                        ? formatCurrency(resp.proposed_price)
                        : "-"
                    }}
                  </td>
                  <td>{{ resp.driver_note || "-" }}</td>
                  <td class="date-cell">
                    {{ formatDateTime(resp.responded_at) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Add Booking Modal -->
        <div
          v-if="showAddBookingModal"
          class="modal-overlay"
          @click.self="showAddBookingModal = false"
        >
          <div class="modal-card details-modal">
            <div class="modal-header">
              <h3>Add Booking</h3>
              <button class="close-btn" @click="showAddBookingModal = false">
                ✕
              </button>
            </div>
            <div class="modal-content">
              <div class="add-driver-form">
                <div class="form-field">
                  <label>Vehicle Type *</label>
                  <select v-model="newBooking.vehicle_name" class="form-input">
                    <option value="" disabled>Select bus type...</option>
                    <option v-for="bt in busTypeOptions" :key="bt" :value="bt">
                      {{ bt }}
                    </option>
                  </select>
                </div>
                <div class="form-row-2col">
                  <div class="form-field">
                    <label>Departure Date *</label>
                    <input
                      v-model="newBooking.departure_date"
                      type="date"
                      class="form-input"
                    />
                  </div>
                  <div class="form-field">
                    <label>Departure Time *</label>
                    <input
                      v-model="newBooking.departure_time"
                      type="time"
                      class="form-input"
                    />
                  </div>
                </div>
                <div class="form-field">
                  <label>Pickup Location *</label>
                  <input
                    v-model="newBooking.pickup_location"
                    type="text"
                    placeholder="Enter pickup location"
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Dropoff Location *</label>
                  <input
                    v-model="newBooking.dropoff_location"
                    type="text"
                    placeholder="Enter dropoff location"
                    class="form-input"
                  />
                </div>
                <div class="form-row-2col">
                  <div class="form-field">
                    <label>Return Date *</label>
                    <input
                      v-model="newBooking.return_date"
                      type="date"
                      class="form-input"
                    />
                  </div>
                  <div class="form-field">
                    <label>Return Time *</label>
                    <input
                      v-model="newBooking.return_time"
                      type="time"
                      class="form-input"
                    />
                  </div>
                </div>
                <div class="form-row-2col">
                  <div class="form-field">
                    <label>Number of Vehicles</label>
                    <input
                      v-model="newBooking.number_of_vehicles"
                      type="number"
                      min="1"
                      class="form-input"
                    />
                  </div>
                  <div class="form-field">
                    <label>Agreed Price (₦)</label>
                    <input
                      v-model="newBooking.agreed_price"
                      type="number"
                      min="0"
                      placeholder="Optional"
                      class="form-input"
                    />
                  </div>
                </div>
                <div class="form-field">
                  <label>Customer Name</label>
                  <input
                    v-model="newBooking.customer_name"
                    type="text"
                    placeholder="Customer name (optional)"
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Customer Phone</label>
                  <input
                    v-model="newBooking.customer_phone"
                    type="tel"
                    placeholder="+234..."
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Notes</label>
                  <textarea
                    v-model="newBooking.notes"
                    rows="2"
                    placeholder="Any additional notes..."
                    class="form-input"
                    style="resize: vertical"
                  ></textarea>
                </div>
                <p v-if="addBookingError" class="set-cost-error">
                  {{ addBookingError }}
                </p>
                <div class="modal-actions" style="margin-top: 16px">
                  <button
                    class="cancel-btn"
                    @click="showAddBookingModal = false"
                  >
                    Cancel
                  </button>
                  <button
                    class="set-cost-btn"
                    @click="handleAddBooking"
                    :disabled="isAddingBooking"
                    style="flex: 1"
                  >
                    {{ isAddingBooking ? "Saving..." : "Add Booking" }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Add Driver Modal -->
        <div
          v-if="showAddDriverModal"
          class="modal-overlay"
          @click.self="showAddDriverModal = false"
        >
          <div class="modal-card details-modal">
            <div class="modal-header">
              <h3>Add Driver</h3>
              <button class="close-btn" @click="showAddDriverModal = false">
                ✕
              </button>
            </div>
            <div class="modal-content">
              <div class="add-driver-form">
                <div class="form-field">
                  <label>Full Name *</label>
                  <input
                    v-model="newDriver.full_name"
                    type="text"
                    placeholder="Driver full name"
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Phone Number(s) *</label>
                  <div v-for="(ph, idx) in newDriver.phones" :key="idx" class="multi-phone-row">
                    <input
                      v-model="newDriver.phones[idx]"
                      type="tel"
                      placeholder="+234..."
                      class="form-input"
                      style="flex:1;"
                    />
                    <button type="button" class="remove-phone-btn" @click="newDriver.phones.splice(idx, 1)" v-if="newDriver.phones.length > 1">✕</button>
                  </div>
                  <button type="button" class="add-phone-btn" @click="newDriver.phones.push('')">+ Add another number</button>
                </div>
                <div class="form-field">
                  <label>Email</label>
                  <input
                    v-model="newDriver.email"
                    type="email"
                    placeholder="driver@email.com"
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Bus Type *</label>
                  <select
                    v-model="newDriver.service_types_input"
                    class="form-input"
                  >
                    <option value="" disabled>Select bus type...</option>
                    <option v-for="bt in busTypeOptions" :key="bt" :value="bt">
                      {{ bt }}
                    </option>
                  </select>
                </div>

                <div class="form-field">
                  <label>Vehicle Description</label>
                  <input
                    v-model="newDriver.vehicle_description"
                    type="text"
                    placeholder="e.g. 2020 Toyota Hiace"
                    class="form-input"
                  />
                </div>
                <div class="form-field">
                  <label>Vehicle Plate</label>
                  <input
                    v-model="newDriver.vehicle_plate"
                    type="text"
                    placeholder="e.g. ABC-123-XY"
                    class="form-input"
                  />
                </div>
                <p v-if="addDriverError" class="set-cost-error">
                  {{ addDriverError }}
                </p>
                <p v-if="addDriverSuccess" class="set-cost-success">
                  {{ addDriverSuccess }}
                </p>
                <div class="modal-actions" style="margin-top: 16px">
                  <button
                    class="cancel-btn"
                    @click="showAddDriverModal = false"
                  >
                    Cancel
                  </button>
                  <button
                    class="set-cost-btn"
                    @click="handleAddDriver"
                    :disabled="isAddingDriver"
                    style="flex: 1"
                  >
                    {{ isAddingDriver ? "Saving..." : "Add Driver" }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Edit Driver Modal -->
        <div v-if="showEditDriverModal" class="modal-overlay" @click.self="showEditDriverModal = false">
          <div class="modal-card details-modal">
            <div class="modal-header">
              <h3>Edit Driver</h3>
              <button class="close-btn" @click="showEditDriverModal = false">✕</button>
            </div>
            <div class="modal-content">
              <div class="add-driver-form">
                <div class="form-field">
                  <label>Full Name *</label>
                  <input v-model="editDriver.full_name" type="text" placeholder="Driver full name" class="form-input" />
                </div>
                <div class="form-field">
                  <label>Phone Number(s) *</label>
                  <div v-for="(ph, idx) in editDriver.phones" :key="idx" class="multi-phone-row">
                    <input v-model="editDriver.phones[idx]" type="tel" placeholder="+234..." class="form-input" style="flex:1;" />
                    <button type="button" class="remove-phone-btn" @click="editDriver.phones.splice(idx, 1)" v-if="editDriver.phones.length > 1">✕</button>
                  </div>
                  <button type="button" class="add-phone-btn" @click="editDriver.phones.push('')">+ Add another number</button>
                </div>
                <div class="form-field">
                  <label>Email</label>
                  <input v-model="editDriver.email" type="email" placeholder="driver@email.com" class="form-input" />
                </div>
                <div class="form-field">
                  <label>Bus Type</label>
                  <select v-model="editDriver.service_types_input" class="form-input">
                    <option value="" disabled>Select bus type...</option>
                    <option v-for="bt in busTypeOptions" :key="bt" :value="bt">{{ bt }}</option>
                  </select>
                </div>
                <div class="form-field">
                  <label>Vehicle Description</label>
                  <input v-model="editDriver.vehicle_description" type="text" placeholder="e.g. 2020 Toyota Hiace" class="form-input" />
                </div>
                <div class="form-field">
                  <label>Vehicle Plate</label>
                  <input v-model="editDriver.vehicle_plate" type="text" placeholder="e.g. ABC-123-XY" class="form-input" />
                </div>
                <div class="form-field">
                  <label>Status</label>
                  <select v-model="editDriver.is_active" class="form-input">
                    <option :value="true">Active</option>
                    <option :value="false">Inactive</option>
                  </select>
                </div>
                <p v-if="editDriverError" class="set-cost-error">{{ editDriverError }}</p>
                <div class="modal-actions" style="margin-top:16px;">
                  <button class="cancel-btn" @click="showEditDriverModal = false">Cancel</button>
                  <button class="set-cost-btn" @click="handleEditDriver" :disabled="isEditingDriver" style="flex:1;">
                    {{ isEditingDriver ? "Saving..." : "Save Changes" }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Delete Driver Confirmation -->
        <div v-if="showDeleteDriverConfirm" class="modal-overlay" @click.self="showDeleteDriverConfirm = false">
          <div class="modal-card" style="max-width:420px;text-align:center;">
            <h3 style="color:#113768;margin-bottom:12px;">Delete Driver</h3>
            <p style="color:#555;margin-bottom:24px;">
              Are you sure you want to delete <strong>{{ driverToDelete?.full_name }}</strong>? This cannot be undone.
            </p>
            <div class="modal-actions">
              <button class="cancel-btn" @click="showDeleteDriverConfirm = false">Cancel</button>
              <button class="set-cost-btn" style="flex:1;background:#dc3545;" @click="handleDeleteDriver" :disabled="isDeletingDriver">
                {{ isDeletingDriver ? "Deleting..." : "Delete" }}
              </button>
            </div>
          </div>
        </div>

        <!-- Booking Details Modal -->
        <div
          v-if="showBookingDetailsModal"
          class="modal-overlay"
          @click.self="showBookingDetailsModal = false"
        >
          <div class="modal-card details-modal">
            <div class="modal-header">
              <h3>Booking Details</h3>
              <button
                class="close-btn"
                @click="showBookingDetailsModal = false"
              >
                ✕
              </button>
            </div>

            <div v-if="selectedBooking" class="modal-content">
              <!-- Booking Info -->
              <div class="detail-section">
                <h4 class="section-title">Booking Information</h4>
                <div class="detail-grid">
                  <div class="detail-item">
                    <label>Vehicle Type</label>
                    <span class="vehicle-badge">{{
                      selectedBooking.vehicle_name
                    }}</span>
                  </div>
                  <div class="detail-item">
                    <label>Status</label>
                    <span
                      :class="[
                        'status-badge',
                        `status-${selectedBooking.status}`,
                      ]"
                      >{{ selectedBooking.status }}</span
                    >
                  </div>
                  <div class="detail-item">
                    <label>Created</label>
                    <span>{{
                      formatDateTime(selectedBooking.created_at)
                    }}</span>
                  </div>
                  <div class="detail-item">
                    <label>Number of Vehicles</label>
                    <span>{{ selectedBooking.number_of_vehicles }}</span>
                  </div>
                </div>
              </div>

              <!-- Route Info -->
              <div class="detail-section">
                <h4 class="section-title">Route Information</h4>
                <div class="detail-grid">
                  <div class="detail-item full-width">
                    <label>Pickup Location</label>
                    <span>{{ selectedBooking.pickup_location }}</span>
                  </div>
                  <div class="detail-item full-width">
                    <label>Dropoff Location</label>
                    <span>{{ selectedBooking.dropoff_location }}</span>
                  </div>
                  <div class="detail-item">
                    <label>Departure Date & Time</label>
                    <span
                      >{{ formatDate(selectedBooking.departure_date) }} at
                      {{ formatTime12(selectedBooking.departure_time) }}</span
                    >
                  </div>
                  <div class="detail-item">
                    <label>Return Date & Time</label>
                    <span
                      >{{ formatDate(selectedBooking.return_date) }} at
                      {{ formatTime12(selectedBooking.return_time) }}</span
                    >
                  </div>
                </div>
              </div>

              <!-- Fare Info -->
              <div class="detail-section">
                <h4 class="section-title">Fare Information</h4>
                <div class="detail-grid">
                  <div class="detail-item">
                    <label>Fare Range</label>
                    <span
                      class="fare-cell"
                      v-if="
                        selectedBooking.fare_min && selectedBooking.fare_max
                      "
                    >
                      {{ formatCurrency(selectedBooking.fare_min) }} —
                      {{ formatCurrency(selectedBooking.fare_max) }}
                    </span>
                    <span class="fare-cell" v-else>{{
                      formatCurrency(selectedBooking.estimated_fare)
                    }}</span>
                  </div>
                  <div class="detail-item">
                    <label>Agreed Price</label>
                    <span
                      class="fare-cell"
                      :class="{ 'cost-set': selectedBooking.agreed_price }"
                      >{{
                        selectedBooking.agreed_price
                          ? formatCurrency(selectedBooking.agreed_price)
                          : "Not set"
                      }}</span
                    >
                  </div>
                  <div class="detail-item">
                    <label>Customer Price</label>
                    <span
                      class="fare-cell fare-customer"
                      v-if="selectedBooking.agreed_price"
                    >
                      {{
                        formatCurrency(
                          Math.round(selectedBooking.agreed_price * 1.2),
                        )
                      }}
                    </span>
                    <span class="text-muted" v-else>—</span>
                  </div>
                </div>

                <!-- Set Cost (hidden once cost is set) -->
                <div
                  v-if="!selectedBooking.agreed_price"
                  class="set-cost-section"
                >
                  <label class="set-cost-label"
                    >Set Cost for this booking</label
                  >
                  <div class="set-cost-row">
                    <div class="set-cost-input-wrapper">
                      <span class="currency-prefix">₦</span>
                      <input
                        type="number"
                        v-model="setCostInput"
                        placeholder="Enter amount"
                        class="set-cost-input"
                        min="0"
                      />
                    </div>
                    <button
                      class="set-cost-btn"
                      @click="handleSetCost"
                      :disabled="isSettingCost || !setCostInput"
                    >
                      {{ isSettingCost ? "Saving..." : "Set Cost" }}
                    </button>
                  </div>
                  <p v-if="setCostError" class="set-cost-error">
                    {{ setCostError }}
                  </p>
                  <p v-if="setCostSuccess" class="set-cost-success">
                    {{ setCostSuccess }}
                  </p>
                </div>

                <!-- Assign Driver (shown after cost is set, hidden once driver is assigned) -->
                <div
                  v-if="
                    selectedBooking.agreed_price && !selectedBooking.driver_name
                  "
                  class="set-cost-section"
                >
                  <label class="set-cost-label">Assign Driver</label>
                  <div class="set-cost-row">
                    <select v-model="selectedDriverId" class="driver-select">
                      <option value="" disabled>Select a driver...</option>
                      <option v-for="d in drivers" :key="d.id" :value="d.id">
                        {{ d.full_name }} — {{ d.phone || "No phone" }}
                      </option>
                    </select>
                    <button
                      class="set-cost-btn"
                      @click="handleAssignDriver"
                      :disabled="isAssigningDriver || !selectedDriverId"
                    >
                      {{ isAssigningDriver ? "Saving..." : "Assign Driver" }}
                    </button>
                  </div>
                  <p
                    v-if="drivers.length === 0"
                    class="text-muted"
                    style="margin-top: 6px; font-size: 12px"
                  >
                    No drivers registered yet.
                  </p>
                  <p v-if="assignDriverError" class="set-cost-error">
                    {{ assignDriverError }}
                  </p>
                  <p v-if="assignDriverSuccess" class="set-cost-success">
                    {{ assignDriverSuccess }}
                  </p>
                </div>

                <!-- Driver assigned info -->
                <div
                  v-if="selectedBooking.driver_name"
                  class="set-cost-section"
                >
                  <label class="set-cost-label">Assigned Driver</label>
                  <p class="assigned-driver-info">
                    <strong>{{ selectedBooking.driver_name }}</strong> ·
                    {{ selectedBooking.driver_phone }}
                  </p>
                </div>
              </div>

              <!-- Payment Info -->
              <div class="detail-section">
                <h4 class="section-title">Payment Status</h4>
                <div class="detail-grid">
                  <div class="detail-item">
                    <label>Payment Status</label>
                    <span
                      v-if="selectedBooking.payment_status"
                      :class="[
                        'status-badge',
                        `status-${selectedBooking.payment_status}`,
                      ]"
                    >
                      {{ selectedBooking.payment_status }}
                    </span>
                    <span v-else class="text-muted">Not started</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Users Tab -->
        <div v-if="activeTab === 'users'">
          <div class="dashboard-header">
            <div>
              <h1>Users</h1>
              <p class="booking-count">{{ users.length }} total users</p>
            </div>
            <button
              class="refresh-btn"
              @click="fetchUsers"
              :disabled="isLoadingUsers"
            >
              {{ isLoadingUsers ? "Loading..." : "Refresh" }}
            </button>
          </div>

          <div
            v-if="isLoadingUsers && users.length === 0"
            class="loading-state"
          >
            Loading users...
          </div>

          <div v-else-if="users.length === 0" class="empty-state">
            No users have signed up yet.
          </div>

          <div v-else class="bookings-table-wrapper">
            <table class="bookings-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Provider</th>
                  <th>Date Joined</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="u in users" :key="u.id">
                  <td>{{ u.full_name }}</td>
                  <td>{{ u.email }}</td>
                  <td>{{ u.phone }}</td>
                  <td>
                    <span class="vehicle-badge">{{ u.provider }}</span>
                  </td>
                  <td class="date-cell">{{ formatDateTime(u.created_at) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Event Activity Tab -->
        <div v-if="activeTab === 'event-activity'">
          <div class="dashboard-header">
            <div>
              <h1>Event Activity</h1>
              <p class="booking-count">Transplify Event analytics & recent records</p>
            </div>
            <button class="refresh-btn" @click="fetchEventActivity" :disabled="isLoadingEventActivity">
              {{ isLoadingEventActivity ? "Loading..." : "Refresh" }}
            </button>
          </div>

          <div v-if="isLoadingEventActivity" class="loading-state">Loading event activity...</div>

          <template v-else>
            <!-- Summary stat cards -->
            <div class="ea-stats-grid">
              <div class="ea-stat-card">
                <div class="ea-stat-icon" style="background:#e8f0fb;color:#113768">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" stroke-width="2"/></svg>
                </div>
                <div>
                  <p class="ea-stat-label">Total Bookings</p>
                  <p class="ea-stat-value">{{ eventActivity.bookings?.length ?? 0 }}</p>
                </div>
              </div>
              <div class="ea-stat-card">
                <div class="ea-stat-icon" style="background:#e8f8ee;color:#1a8c40">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" stroke-width="2"/><path d="M8 12.5l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div>
                  <p class="ea-stat-label">Paid Bookings</p>
                  <p class="ea-stat-value">{{ (eventActivity.bookings || []).filter(b => b.payment_status === 'paid').length }}</p>
                </div>
              </div>
              <div class="ea-stat-card">
                <div class="ea-stat-icon" style="background:#f0f4ff;color:#3553a0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>
                </div>
                <div>
                  <p class="ea-stat-label">Subscriptions</p>
                  <p class="ea-stat-value">{{ eventActivity.subscriptions?.length ?? 0 }}</p>
                </div>
              </div>
              <div class="ea-stat-card">
                <div class="ea-stat-icon" style="background:#fff8e6;color:#b07c00">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 12h5v4h-5a2 2 0 010-4z" stroke="currentColor" stroke-width="2"/></svg>
                </div>
                <div>
                  <p class="ea-stat-label">Wallet Transactions</p>
                  <p class="ea-stat-value">{{ eventActivity.wallet_transactions?.length ?? 0 }}</p>
                </div>
              </div>
            </div>

            <!-- Charts grid -->
            <div class="ea-charts-grid">
              <div class="ea-chart-card">
                <h3 class="ea-chart-title">Booking Status</h3>
                <div class="ea-chart-wrap">
                  <canvas ref="bookingStatusChartEl" height="220"></canvas>
                </div>
                <div v-if="!eventActivity.bookings?.length" class="chart-empty">No data yet.</div>
              </div>

              <div class="ea-chart-card">
                <h3 class="ea-chart-title">Subscription Status</h3>
                <div class="ea-chart-wrap">
                  <canvas ref="subStatusChartEl" height="220"></canvas>
                </div>
                <div v-if="!eventActivity.subscriptions?.length" class="chart-empty">No data yet.</div>
              </div>

              <div class="ea-chart-card ea-chart-card--wide">
                <h3 class="ea-chart-title">Wallet Activity (₦)</h3>
                <div class="ea-chart-wrap">
                  <canvas ref="walletChartEl" height="160"></canvas>
                </div>
                <div v-if="!eventActivity.wallet_transactions?.length" class="chart-empty">No data yet.</div>
              </div>
            </div>

            <!-- Recent Bookings list -->
            <h2 class="ea-section-title">Recent Bookings</h2>
            <div v-if="!eventActivity.bookings?.length" class="empty-state" style="margin-bottom:24px">No bookings yet.</div>
            <div v-else class="ea-activity-list" style="margin-bottom:28px">
              <div v-for="b in eventActivity.bookings" :key="b.id" class="ea-activity-row">
                <div class="ea-activity-icon" style="background:#e8f0fb">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="#113768" stroke-width="2" stroke-linecap="round"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="#113768" stroke-width="2"/></svg>
                </div>
                <div class="ea-activity-body">
                  <p class="ea-activity-title">{{ b.user_name }} — Seat {{ b.seat_number }}</p>
                  <p class="ea-activity-sub">{{ b.bus_name }} · {{ b.session_key }} · ₦{{ (b.amount || 0).toLocaleString() }}</p>
                </div>
                <span :class="['ea-badge', b.payment_status === 'paid' ? 'ea-badge--green' : b.payment_status === 'subscribed' ? 'ea-badge--blue' : 'ea-badge--grey']">{{ b.payment_status }}</span>
                <span class="ea-activity-time">{{ formatDateTime(b.created_at) }}</span>
              </div>
            </div>

            <!-- Recent Subscriptions list -->
            <h2 class="ea-section-title">Recent Subscriptions</h2>
            <div v-if="!eventActivity.subscriptions?.length" class="empty-state" style="margin-bottom:24px">No subscriptions yet.</div>
            <div v-else class="ea-activity-list" style="margin-bottom:28px">
              <div v-for="s in eventActivity.subscriptions" :key="s.id" class="ea-activity-row">
                <div class="ea-activity-icon" style="background:#f0f4ff">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3z" fill="#3553a0"/></svg>
                </div>
                <div class="ea-activity-body">
                  <p class="ea-activity-title">{{ s.member_name }}</p>
                  <p class="ea-activity-sub">{{ s.member_phone }} · ₦{{ (s.weekly_amount || 0).toLocaleString() }}/week</p>
                </div>
                <span :class="['ea-badge', s.status === 'active' ? 'ea-badge--green' : s.status === 'paused' ? 'ea-badge--yellow' : 'ea-badge--red']">{{ s.status }}</span>
                <span class="ea-activity-time">{{ formatDateTime(s.created_at) }}</span>
              </div>
            </div>

            <!-- Recent Wallet Transactions list -->
            <h2 class="ea-section-title">Recent Wallet Transactions</h2>
            <div v-if="!eventActivity.wallet_transactions?.length" class="empty-state">No wallet transactions yet.</div>
            <div v-else class="ea-activity-list">
              <div v-for="t in eventActivity.wallet_transactions" :key="t.id" class="ea-activity-row">
                <div class="ea-activity-icon" :style="t.tx_type === 'credit' ? 'background:#e8f8ee' : 'background:#fff0f0'">
                  <svg v-if="t.tx_type === 'credit'" width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="#1a8c40" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12l7 7 7-7" stroke="#cc2222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div class="ea-activity-body">
                  <p class="ea-activity-title">{{ t.member_name }} · ₦{{ (t.amount || 0).toLocaleString() }}</p>
                  <p class="ea-activity-sub">{{ t.description || '—' }}</p>
                </div>
                <span :class="['ea-badge', t.tx_type === 'credit' ? 'ea-badge--green' : 'ea-badge--red']">{{ t.tx_type }}</span>
                <span class="ea-activity-time">{{ formatDateTime(t.created_at) }}</span>
              </div>
            </div>

            <!-- ── Registered Coordinators ───────────────────────────────── -->
            <div class="ea-people-header" style="margin-top:40px">
              <h2 class="ea-section-title" style="margin:0">Registered Coordinators</h2>
              <span class="ea-people-count">{{ eventCoordinators.length }} total</span>
            </div>
            <div v-if="isLoadingCoordinators" class="loading-state" style="margin:12px 0">Loading coordinators...</div>
            <div v-else-if="!eventCoordinators.length" class="empty-state" style="margin-bottom:24px">No coordinators registered yet.</div>
            <div v-else class="ea-people-table-wrap" style="margin-bottom:32px">
              <table class="ea-people-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Bus</th>
                    <th>Role</th>
                    <th>Signed Up</th>
                    <th>Subscribers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="c in eventCoordinators" :key="c.id">
                    <td><span class="ea-name-pill">{{ c.name }}</span></td>
                    <td class="ea-muted">{{ c.email }}</td>
                    <td class="ea-muted">{{ c.bus_name }}</td>
                    <td><span class="ea-badge ea-badge--blue">{{ c.role }}</span></td>
                    <td class="ea-muted">{{ formatDateTime(c.created_at) }}</td>
                    <td>
                      <button class="ea-view-more-btn" @click="toggleCoordinatorSubs(c.id)">
                        {{ expandedCoordinator === c.id ? 'Hide' : 'View More' }}
                      </button>
                    </td>
                  </tr>
                  <!-- Inline expanded subscribers row -->
                  <template v-if="expandedCoordinator">
                    <tr v-if="expandedCoordinator === c.id" class="ea-subs-expand-row">
                      <td colspan="6">
                        <div v-if="isLoadingCoordSubs" class="ea-inline-loading">Loading subscribers...</div>
                        <template v-else>
                          <div v-if="!coordSubsData.bookings?.length" class="ea-inline-empty">No subscribers yet for this coordinator.</div>
                          <template v-else>
                            <div class="ea-subs-summary">
                              <span>Total: <strong>{{ coordSubsData.bookings.length }}</strong></span>
                              <span>Paid: <strong style="color:#1a8c40">{{ coordSubsData.bookings.filter(b=>b.payment_status==='paid').length }}</strong></span>
                              <span>Pending: <strong style="color:#b07c00">{{ coordSubsData.bookings.filter(b=>b.payment_status==='pending').length }}</strong></span>
                            </div>
                            <table class="ea-subs-table">
                              <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Seat</th><th>Session</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                              <tbody>
                                <tr v-for="b in coordSubsData.bookings" :key="b.id">
                                  <td>{{ b.user_name }}</td>
                                  <td class="ea-muted">{{ b.user_phone }}</td>
                                  <td class="ea-muted">{{ b.user_email || '—' }}</td>
                                  <td class="ea-muted">{{ b.seat_number }}</td>
                                  <td><span class="ea-session-key">{{ b.session_key }}</span></td>
                                  <td>₦{{ (b.amount||0).toLocaleString() }}</td>
                                  <td><span :class="['ea-badge', b.payment_status==='paid'?'ea-badge--green':b.payment_status==='subscribed'?'ea-badge--blue':'ea-badge--grey']">{{ b.payment_status }}</span></td>
                                  <td class="ea-muted">{{ formatDateTime(b.created_at) }}</td>
                                </tr>
                              </tbody>
                            </table>
                          </template>
                        </template>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>

            <!-- ── Registered Users (Event Book) ────────────────────────── -->
            <div class="ea-people-header">
              <h2 class="ea-section-title" style="margin:0">Registered Users (Event Book)</h2>
              <span class="ea-people-count">{{ eventMembers.length }} total</span>
            </div>
            <div v-if="isLoadingMembers" class="loading-state" style="margin:12px 0">Loading users...</div>
            <div v-else-if="!eventMembers.length" class="empty-state">No users registered yet.</div>
            <div v-else class="ea-people-table-wrap">
              <table class="ea-people-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Email Verified</th>
                    <th>Signed Up</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="m in eventMembers" :key="m.id">
                    <td><span class="ea-name-pill">{{ m.name }}</span></td>
                    <td class="ea-muted">{{ m.email }}</td>
                    <td class="ea-muted">{{ m.phone }}</td>
                    <td>
                      <span :class="['ea-badge', m.email_verified ? 'ea-badge--green' : 'ea-badge--grey']">
                        {{ m.email_verified ? 'Verified' : 'Pending' }}
                      </span>
                    </td>
                    <td class="ea-muted">{{ formatDateTime(m.created_at) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

definePageMeta({ layout: false });

useHead({
  script: [
    { src: "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js", defer: true },
  ],
});

// Chart refs for trip activity
const bookingStatusChartEl = ref(null);
const subStatusChartEl = ref(null);
const walletChartEl = ref(null);
let bookingStatusChart = null;
let subStatusChart = null;
let walletChart = null;

const waitForChartJs = () => new Promise((resolve) => {
  const check = () => { if (window.Chart) resolve(); else setTimeout(check, 100); };
  check();
});

const password = ref("");
const showAdminPassword = ref(false);
const isAuthenticated = ref(false);
const authError = ref("");
const isLoading = ref(false);
const bookings = ref([]);
const activeTab = ref("bookings");
const users = ref([]);
const isLoadingUsers = ref(false);
const drivers = ref([]);
const isLoadingDrivers = ref(false);
const driverResponses = ref([]);
const isLoadingResponses = ref(false);
const eventActivity = ref({ bookings: [], subscriptions: [], wallet_transactions: [] });
const isLoadingEventActivity = ref(false);
const eventCoordinators = ref([]);
const isLoadingCoordinators = ref(false);
const eventMembers = ref([]);
const isLoadingMembers = ref(false);
const expandedCoordinator = ref(null);
const coordSubsData = ref({ sessions: [], bookings: [] });
const isLoadingCoordSubs = ref(false);
const showBookingDetailsModal = ref(false);
const selectedBooking = ref(null);
const setCostInput = ref("");
const isSettingCost = ref(false);
const setCostError = ref("");
const setCostSuccess = ref("");
const selectedDriverId = ref("");
const isAssigningDriver = ref(false);
const assignDriverError = ref("");
const assignDriverSuccess = ref("");

// Add Booking modal
const showAddBookingModal = ref(false);
const isAddingBooking = ref(false);
const addBookingError = ref("");
const newBooking = ref({
  vehicle_name: "",
  departure_date: "",
  departure_time: "",
  pickup_location: "",
  dropoff_location: "",
  return_date: "",
  return_time: "",
  number_of_vehicles: 1,
  agreed_price: "",
  customer_name: "",
  customer_phone: "",
  notes: "",
});

const openAddBookingModal = () => {
  newBooking.value = {
    vehicle_name: "",
    departure_date: "",
    departure_time: "",
    pickup_location: "",
    dropoff_location: "",
    return_date: "",
    return_time: "",
    number_of_vehicles: 1,
    agreed_price: "",
    customer_name: "",
    customer_phone: "",
    notes: "",
  };
  addBookingError.value = "";
  showAddBookingModal.value = true;
};

const handleAddBooking = async () => {
  addBookingError.value = "";
  const b = newBooking.value;
  if (!b.vehicle_name) {
    addBookingError.value = "Please select a vehicle type.";
    return;
  }
  if (!b.departure_date || !b.departure_time) {
    addBookingError.value = "Departure date and time are required.";
    return;
  }
  if (!b.pickup_location.trim() || !b.dropoff_location.trim()) {
    addBookingError.value = "Pickup and dropoff locations are required.";
    return;
  }
  if (!b.return_date || !b.return_time) {
    addBookingError.value = "Return date and time are required.";
    return;
  }

  isAddingBooking.value = true;
  try {
    const body = {
      vehicle_name: b.vehicle_name,
      departure_date: b.departure_date,
      departure_time: b.departure_time,
      pickup_location: b.pickup_location.trim(),
      dropoff_location: b.dropoff_location.trim(),
      return_date: b.return_date,
      return_time: b.return_time,
      number_of_vehicles: Number(b.number_of_vehicles) || 1,
      notes: b.notes.trim() || null,
      customer_name: b.customer_name.trim() || null,
      customer_phone: b.customer_phone.trim() || null,
      payment_status: "pending",
      trip_code: String(Math.floor(1000 + Math.random() * 9000)),
    };
    if (b.agreed_price && Number(b.agreed_price) > 0) {
      body.agreed_price = Number(b.agreed_price);
    }

    await $fetch("/api/admin/bookings", {
      method: "POST",
      body: { password: password.value, ...body },
    });

    showAddBookingModal.value = false;
    showToast("Booking added successfully!");
    fetchBookings();
  } catch (e) {
    addBookingError.value =
      e.data?.statusMessage || "Failed to add booking. Please try again.";
  } finally {
    isAddingBooking.value = false;
  }
};

// Bookings filters
const filterDateFrom = ref("");
const filterDateTo = ref("");
const filterBusType = ref("");
const filterStatus = ref("");
const filterDriverAssigned = ref("");

const uniqueVehicleTypes = computed(() => {
  const types = bookings.value.map((b) => b.vehicle_name).filter(Boolean);
  return [...new Set(types)].sort();
});

const filteredBookings = computed(() => {
  return bookings.value.filter((b) => {
    if (filterDateFrom.value && b.departure_date < filterDateFrom.value)
      return false;
    if (filterDateTo.value && b.departure_date > filterDateTo.value)
      return false;
    if (filterBusType.value && b.vehicle_name !== filterBusType.value)
      return false;
    if (filterStatus.value && b.status !== filterStatus.value) return false;
    if (filterDriverAssigned.value === "assigned" && !b.driver_name)
      return false;
    if (filterDriverAssigned.value === "unassigned" && b.driver_name)
      return false;
    return true;
  });
});

const clearBookingFilters = () => {
  filterDateFrom.value = "";
  filterDateTo.value = "";
  filterBusType.value = "";
  filterStatus.value = "";
  filterDriverAssigned.value = "";
};

// Drivers filter
const filterDriverBusType = ref("");

const uniqueDriverServiceTypes = computed(() => {
  const all = [];
  drivers.value.forEach((d) => {
    if (Array.isArray(d.service_types)) all.push(...d.service_types);
  });
  return [...new Set(all)].sort();
});

const filteredDrivers = computed(() => {
  if (!filterDriverBusType.value) return drivers.value;
  return drivers.value.filter(
    (d) =>
      Array.isArray(d.service_types) &&
      d.service_types.includes(filterDriverBusType.value),
  );
});

// Page toast
const pageToast = ref({ show: false, message: "", type: "success" });
let toastTimer = null;
const showToast = (message, type = "success") => {
  if (toastTimer) clearTimeout(toastTimer);
  pageToast.value = { show: true, message, type };
  toastTimer = setTimeout(() => {
    pageToast.value.show = false;
  }, 3500);
};

// Bus type options for driver form
const busTypeOptions = [
  "Coaster Bus",
  "Hiace Bus",
  "Danfo Bus (18-Seater)",
  "Danfo Bus (14-Seater)",
  "Danfo Bus (7-Seater)",
];

// Add Driver modal
const showAddDriverModal = ref(false);
const isAddingDriver = ref(false);
const addDriverError = ref("");
const newDriver = ref({
  full_name: "",
  email: "",
  phones: [""],
  service_types_input: "",
  vehicle_description: "",
  vehicle_plate: "",
});

const openAddDriverModal = () => {
  newDriver.value = {
    full_name: "",
    email: "",
    phones: [""],
    service_types_input: "",
    vehicle_description: "",
    vehicle_plate: "",
  };
  addDriverError.value = "";
  showAddDriverModal.value = true;
};

const handleAddDriver = async () => {
  addDriverError.value = "";
  if (!newDriver.value.full_name.trim()) {
    addDriverError.value = "Full name is required.";
    return;
  }
  const filledPhones = newDriver.value.phones.map((p) => p.trim()).filter(Boolean);
  if (filledPhones.length === 0) {
    addDriverError.value = "At least one phone number is required.";
    return;
  }
  if (!newDriver.value.service_types_input) {
    addDriverError.value = "Please select a bus type.";
    return;
  }
  isAddingDriver.value = true;
  try {
    const data = await $fetch("/api/driver/add", {
      method: "POST",
      body: {
        password: password.value,
        full_name: newDriver.value.full_name.trim(),
        email: newDriver.value.email.trim() || null,
        phone: filledPhones.join(", "),
        service_types: [newDriver.value.service_types_input],
        vehicle_description: newDriver.value.vehicle_description.trim() || null,
        vehicle_plate: newDriver.value.vehicle_plate.trim() || null,
      },
    });
    drivers.value.unshift(data);
    showAddDriverModal.value = false;
    showToast("Driver added successfully!", "success");
  } catch (e) {
    addDriverError.value = e.data?.statusMessage || "Failed to add driver.";
  } finally {
    isAddingDriver.value = false;
  }
};

// Driver action dropdown menu
const openDriverMenuId = ref(null);
const toggleDriverMenu = (id) => {
  openDriverMenuId.value = openDriverMenuId.value === id ? null : id;
};
if (typeof window !== "undefined") {
  window.addEventListener("click", () => { openDriverMenuId.value = null; });
}

// Edit Driver modal
const showEditDriverModal = ref(false);
const isEditingDriver = ref(false);
const editDriverError = ref("");
const editDriver = ref(null);

const openEditDriverModal = (driver) => {
  const phones = driver.phone
    ? driver.phone.split(",").map((p) => p.trim()).filter(Boolean)
    : [""];
  editDriver.value = {
    id: driver.id,
    full_name: driver.full_name || "",
    email: driver.email || "",
    phones: phones.length > 0 ? phones : [""],
    service_types_input: driver.service_types?.[0] || "",
    vehicle_description: driver.vehicle_description || "",
    vehicle_plate: driver.vehicle_plate || "",
    is_active: driver.is_active !== false,
  };
  editDriverError.value = "";
  showEditDriverModal.value = true;
};

const handleEditDriver = async () => {
  editDriverError.value = "";
  if (!editDriver.value.full_name.trim()) {
    editDriverError.value = "Full name is required.";
    return;
  }
  const filledPhones = editDriver.value.phones.map((p) => p.trim()).filter(Boolean);
  if (filledPhones.length === 0) {
    editDriverError.value = "At least one phone number is required.";
    return;
  }
  isEditingDriver.value = true;
  try {
    const data = await $fetch("/api/driver/update", {
      method: "PATCH",
      body: {
        password: password.value,
        id: editDriver.value.id,
        full_name: editDriver.value.full_name.trim(),
        email: editDriver.value.email.trim() || null,
        phone: filledPhones.join(", "),
        service_types: editDriver.value.service_types_input ? [editDriver.value.service_types_input] : [],
        vehicle_description: editDriver.value.vehicle_description.trim() || null,
        vehicle_plate: editDriver.value.vehicle_plate.trim() || null,
        is_active: editDriver.value.is_active,
      },
    });
    const idx = drivers.value.findIndex((d) => d.id === data.id);
    if (idx !== -1) drivers.value[idx] = data;
    showEditDriverModal.value = false;
    showToast("Driver updated successfully!", "success");
  } catch (e) {
    editDriverError.value = e.data?.statusMessage || "Failed to update driver.";
  } finally {
    isEditingDriver.value = false;
  }
};

// Delete Driver
const showDeleteDriverConfirm = ref(false);
const isDeletingDriver = ref(false);
const driverToDelete = ref(null);

const confirmDeleteDriver = (driver) => {
  driverToDelete.value = driver;
  showDeleteDriverConfirm.value = true;
};

const handleDeleteDriver = async () => {
  if (!driverToDelete.value) return;
  isDeletingDriver.value = true;
  try {
    await $fetch("/api/driver/delete", {
      method: "DELETE",
      body: { password: password.value, id: driverToDelete.value.id },
    });
    drivers.value = drivers.value.filter((d) => d.id !== driverToDelete.value.id);
    showDeleteDriverConfirm.value = false;
    driverToDelete.value = null;
    showToast("Driver deleted.", "success");
  } catch (e) {
    showToast(e.data?.statusMessage || "Failed to delete driver.", "error");
  } finally {
    isDeletingDriver.value = false;
  }
};

const authenticate = async () => {
  authError.value = "";
  isLoading.value = true;

  try {
    const data = await $fetch(
      `/api/bookings?password=${encodeURIComponent(password.value)}`,
    );
    bookings.value = data;
    isAuthenticated.value = true;
  } catch (error) {
    if (error.statusCode === 401) {
      authError.value = "Incorrect password. Please try again.";
    } else {
      authError.value = "Something went wrong. Please try again.";
    }
  } finally {
    isLoading.value = false;
  }
};

const fetchBookings = async () => {
  isLoading.value = true;
  try {
    const data = await $fetch(
      `/api/bookings?password=${encodeURIComponent(password.value)}`,
    );
    bookings.value = data;
  } catch (error) {
    console.error("Error fetching bookings:", error);
  } finally {
    isLoading.value = false;
  }
};

const fetchUsers = async () => {
  isLoadingUsers.value = true;
  try {
    const data = await $fetch(
      `/api/users?password=${encodeURIComponent(password.value)}`,
    );
    users.value = data;
  } catch (error) {
    console.error("Error fetching users:", error);
  } finally {
    isLoadingUsers.value = false;
  }
};

const switchToUsers = () => {
  activeTab.value = "users";
  if (users.value.length === 0) fetchUsers();
};

const fetchDrivers = async () => {
  isLoadingDrivers.value = true;
  try {
    const data = await $fetch(
      `/api/driver/list?password=${encodeURIComponent(password.value)}`,
    );
    drivers.value = data;
  } catch (error) {
    console.error("Error fetching drivers:", error);
  } finally {
    isLoadingDrivers.value = false;
  }
};

const switchToDrivers = () => {
  activeTab.value = "drivers";
  if (drivers.value.length === 0) fetchDrivers();
};

const fetchDriverResponses = async () => {
  isLoadingResponses.value = true;
  try {
    const data = await $fetch(
      `/api/driver/responses?password=${encodeURIComponent(password.value)}`,
    );
    driverResponses.value = data;
  } catch (error) {
    console.error("Error fetching responses:", error);
  } finally {
    isLoadingResponses.value = false;
  }
};

const switchToResponses = () => {
  activeTab.value = "responses";
  if (driverResponses.value.length === 0) fetchDriverResponses();
};

const fetchEventCoordinators = async () => {
  isLoadingCoordinators.value = true;
  try {
    eventCoordinators.value = await $fetch("/api/admin/event-coordinators");
  } catch { /* ignore */ } finally {
    isLoadingCoordinators.value = false;
  }
};

const fetchEventMembers = async () => {
  isLoadingMembers.value = true;
  try {
    eventMembers.value = await $fetch("/api/admin/event-members");
  } catch { /* ignore */ } finally {
    isLoadingMembers.value = false;
  }
};

const toggleCoordinatorSubs = async (adminId) => {
  if (expandedCoordinator.value === adminId) {
    expandedCoordinator.value = null;
    return;
  }
  expandedCoordinator.value = adminId;
  isLoadingCoordSubs.value = true;
  coordSubsData.value = { sessions: [], bookings: [] };
  try {
    coordSubsData.value = await $fetch(`/api/admin/coordinator-subscribers?adminId=${adminId}`);
  } catch { /* ignore */ } finally {
    isLoadingCoordSubs.value = false;
  }
};

const fetchEventActivity = async () => {
  isLoadingEventActivity.value = true;
  try {
    const data = await $fetch("/api/event/admin/activity-log");
    eventActivity.value = data;
    await nextTick();
    initEventActivityCharts();
  } catch {
    // silently ignore
  } finally {
    isLoadingEventActivity.value = false;
  }
};

const initEventActivityCharts = async () => {
  await waitForChartJs();
  const Chart = window.Chart;

  // Booking status donut
  const paid = (eventActivity.value.bookings || []).filter(b => b.payment_status === 'paid').length;
  const subscribed = (eventActivity.value.bookings || []).filter(b => b.payment_status === 'subscribed').length;
  const other = (eventActivity.value.bookings || []).filter(b => !['paid', 'subscribed'].includes(b.payment_status)).length;
  if (bookingStatusChartEl.value) {
    bookingStatusChart?.destroy();
    bookingStatusChart = new Chart(bookingStatusChartEl.value, {
      type: 'doughnut',
      data: {
        labels: ['Paid', 'Subscribed', 'Other'],
        datasets: [{ data: [paid, subscribed, other], backgroundColor: ['#1a8c40', '#113768', '#b07c00'], borderWidth: 2 }],
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 12 } } } },
    });
  }

  // Subscription status donut
  const active = (eventActivity.value.subscriptions || []).filter(s => s.status === 'active').length;
  const paused = (eventActivity.value.subscriptions || []).filter(s => s.status === 'paused').length;
  const cancelled = (eventActivity.value.subscriptions || []).filter(s => s.status === 'cancelled').length;
  if (subStatusChartEl.value) {
    subStatusChart?.destroy();
    subStatusChart = new Chart(subStatusChartEl.value, {
      type: 'doughnut',
      data: {
        labels: ['Active', 'Paused', 'Cancelled'],
        datasets: [{ data: [active, paused, cancelled], backgroundColor: ['#1a8c40', '#b07c00', '#cc2222'], borderWidth: 2 }],
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 12 } } } },
    });
  }

  // Wallet activity bar
  const credits = (eventActivity.value.wallet_transactions || []).filter(t => t.tx_type === 'credit').reduce((s, t) => s + (t.amount || 0), 0);
  const debits = (eventActivity.value.wallet_transactions || []).filter(t => t.tx_type === 'debit').reduce((s, t) => s + (t.amount || 0), 0);
  if (walletChartEl.value) {
    walletChart?.destroy();
    walletChart = new Chart(walletChartEl.value, {
      type: 'bar',
      data: {
        labels: ['Credits (Funded)', 'Debits (Spent)'],
        datasets: [{ data: [credits, debits], backgroundColor: ['#1a8c40', '#cc2222'], borderRadius: 6, borderSkipped: false }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { callback: (v) => '₦' + Number(v).toLocaleString() } } },
      },
    });
  }
};

const switchToEventActivity = () => {
  activeTab.value = "event-activity";
  if (!eventActivity.value.bookings?.length) fetchEventActivity();
  else initEventActivityCharts();
  if (!eventCoordinators.value.length) fetchEventCoordinators();
  if (!eventMembers.value.length) fetchEventMembers();
};

const openBookingDetailsModal = (booking) => {
  selectedBooking.value = booking;
  setCostInput.value = "";
  setCostError.value = "";
  setCostSuccess.value = "";
  selectedDriverId.value = "";
  assignDriverError.value = "";
  assignDriverSuccess.value = "";
  showBookingDetailsModal.value = true;
  if (drivers.value.length === 0) fetchDrivers();
};

const handleSetCost = async () => {
  setCostError.value = "";
  setCostSuccess.value = "";
  const amount = Number(setCostInput.value);
  if (!amount || amount <= 0) {
    setCostError.value = "Please enter a valid amount.";
    return;
  }
  isSettingCost.value = true;
  try {
    const updated = await $fetch("/api/bookings", {
      method: "PATCH",
      body: {
        password: password.value,
        id: selectedBooking.value.id,
        agreed_price: amount,
      },
    });
    selectedBooking.value = {
      ...selectedBooking.value,
      agreed_price: updated.agreed_price,
      status: updated.status,
    };
    // Update in the bookings table list too
    const idx = bookings.value.findIndex((b) => b.id === updated.id);
    if (idx !== -1)
      bookings.value[idx] = {
        ...bookings.value[idx],
        agreed_price: updated.agreed_price,
        status: updated.status,
      };
    setCostSuccess.value = "Cost set successfully. Status changed to Approved.";
    setCostInput.value = "";
  } catch (e) {
    setCostError.value =
      e.data?.statusMessage || "Failed to set cost. Please try again.";
  } finally {
    isSettingCost.value = false;
  }
};

const handleAssignDriver = async () => {
  assignDriverError.value = "";
  assignDriverSuccess.value = "";
  const driver = drivers.value.find((d) => d.id === selectedDriverId.value);
  if (!driver) {
    assignDriverError.value = "Please select a driver.";
    return;
  }
  isAssigningDriver.value = true;
  try {
    const updated = await $fetch("/api/bookings", {
      method: "PATCH",
      body: {
        password: password.value,
        id: selectedBooking.value.id,
        driver_name: driver.full_name,
        driver_phone: driver.phone,
      },
    });
    selectedBooking.value = {
      ...selectedBooking.value,
      driver_name: updated.driver_name,
      driver_phone: updated.driver_phone,
    };
    const idx = bookings.value.findIndex((b) => b.id === updated.id);
    if (idx !== -1)
      bookings.value[idx] = {
        ...bookings.value[idx],
        driver_name: updated.driver_name,
        driver_phone: updated.driver_phone,
      };
    assignDriverSuccess.value = "Driver assigned successfully.";
    selectedDriverId.value = "";
  } catch (e) {
    assignDriverError.value =
      e.data?.statusMessage || "Failed to assign driver. Please try again.";
  } finally {
    isAssigningDriver.value = false;
  }
};

const formatCurrency = (amount) => {
  if (!amount) return "₦0";
  return "₦" + Number(amount).toLocaleString("en-NG");
};

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatTime12 = (timeStr) => {
  if (!timeStr) return "";
  const [hours, minutes] = timeStr.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")}${period}`;
};

const formatDateTime = (isoStr) => {
  if (!isoStr) return "-";
  const date = new Date(isoStr);
  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: #fdf9f3;
  font-family: "Lato", sans-serif;
}

/* Auth Gate */
.auth-gate {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

.auth-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
  text-align: center;
}

.auth-logo {
  width: 60px;
  margin-bottom: 20px;
}

.auth-card h2 {
  color: #113768;
  font-family: "Lexend", sans-serif;
  margin-bottom: 8px;
}

.auth-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 24px;
}

.auth-input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  background: #f0f8ff;
  color: #113768;
  margin-bottom: 12px;
  box-sizing: border-box;
}

.auth-input:focus {
  outline: none;
  border-color: #113768;
}

.password-wrapper {
  position: relative;
  margin-bottom: 12px;
}

.password-wrapper .auth-input {
  padding-right: 60px;
  margin-bottom: 0;
}

.toggle-password {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #113768;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}

.auth-error {
  color: #e74c3c;
  font-size: 13px;
  margin-bottom: 12px;
}

.auth-btn {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.auth-btn:hover {
  background: #ef9137;
}

.auth-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

/* Dashboard */
.dashboard {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.sidebar {
  width: 240px;
  background: #113768;
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  padding: 0;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.12);
  z-index: 900;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 20px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-logo {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  object-fit: contain;
}

.logo-area h2 {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  margin: 0;
}

.logo-area h2 .logo-brand {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
}

.logo-area h2 .logo-sub {
  font-family: "Lexend", sans-serif;
  font-size: 11px;
  font-weight: 500;
  color: #ef9137;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 10px;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 500;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  text-align: left;
  white-space: nowrap;
  width: 100%;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-active {
  background: #ef9137 !important;
  color: #fff !important;
}

.nav-icon {
  font-size: 17px;
  flex-shrink: 0;
  width: 20px;
  text-align: center;
}

.nav-label {
  flex: 1;
}

/* Content Area */
.content-area {
  flex: 1;
  margin-left: 240px;
  padding: 32px;
  background: #f4f6f9;
  min-height: 100vh;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  gap: 20px;
}

.dashboard-header h1 {
  color: #113768;
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  margin: 0;
}

.dashboard-header > div {
  flex: 1;
}

.booking-count {
  color: #999;
  font-size: 14px;
  margin-top: 4px;
}

.refresh-btn {
  padding: 10px 24px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.refresh-btn:hover {
  background: #ef9137;
}

.refresh-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

/* States */
.loading-state,
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

/* Table */
.bookings-table-wrapper {
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.bookings-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  font-size: 14px;
}

.bookings-table th {
  background: #113768;
  color: white;
  padding: 14px 16px;
  text-align: left;
  font-weight: 500;
  white-space: nowrap;
}

.bookings-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
  vertical-align: top;
}

.bookings-table tbody tr:hover {
  background: #f8f9fa;
}

.vehicle-badge {
  background: #f0f8ff;
  color: #113768;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 13px;
  white-space: nowrap;
}

.badge-paid {
  background: #e8f8ee;
  color: #1a8c40;
}

.badge-debit {
  background: #fff0f0;
  color: #cc2222;
}

.fare-cell {
  font-weight: bold;
  color: #113768;
  white-space: nowrap;
}

.location-cell {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.center {
  text-align: center;
}

.text-muted {
  color: #999;
  font-size: 12px;
}

.date-cell {
  white-space: nowrap;
  font-size: 13px;
  color: #666;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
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

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.status-completed {
  background: #d4edda;
  color: #155724;
}

/* Driver/Response Styles */
.driver-name {
  font-weight: 600;
  color: #113768;
  display: block;
}

.assign-btn {
  padding: 6px 14px;
  background: #ef9137;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.assign-btn:hover {
  background: #d47d2a;
}
.assign-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.response-accepted {
  background: #d4edda;
  color: #155724;
}
.response-declined {
  background: #f8d7da;
  color: #721c24;
}
.response-counter_offer {
  background: #fff3cd;
  color: #856404;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-card {
  background: white;
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.modal-card h3 {
  color: #113768;
  font-family: "Lexend", sans-serif;
  margin: 0 0 8px;
}

.modal-field {
  margin: 16px 0;
}

.modal-field label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.modal-field select {
  appearance: auto;
}

.modal-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.modal-actions .auth-btn {
  flex: 1;
}

.cancel-btn {
  flex: 1;
  padding: 14px;
  background: #f0f0f0;
  color: #333;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.cancel-btn:hover {
  background: #ddd;
}

/* View More Button */
.view-btn {
  padding: 6px 14px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.view-btn:hover {
  background: #0d2a50;
}
.view-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Details Modal */
.details-modal {
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h3 {
  margin: 0;
  color: #113768;
  font-family: "Lexend", sans-serif;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #113768;
}

.modal-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-section {
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.detail-item {
  display: flex;
  flex-direction: column;
}

.detail-item.full-width {
  grid-column: 1 / -1;
}

.detail-item label {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.detail-item span {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.no-driver-text {
  color: #999;
  font-size: 14px;
  margin: 0;
}

.cost-set {
  color: #155724 !important;
  font-weight: 700 !important;
}

.fare-customer {
  color: #ef9137 !important;
  font-weight: 700 !important;
}

/* Set Cost Section */
.set-cost-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.set-cost-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #113768;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.set-cost-row {
  display: flex;
  gap: 10px;
  align-items: center;
}

.set-cost-input-wrapper {
  display: flex;
  align-items: center;
  border: 1.5px solid #ccc;
  border-radius: 8px;
  overflow: hidden;
  flex: 1;
  background: #fff;
}

.set-cost-input-wrapper:focus-within {
  border-color: #113768;
}

.currency-prefix {
  padding: 0 10px;
  font-size: 15px;
  font-weight: 700;
  color: #113768;
  background: #f0f4ff;
  align-self: stretch;
  display: flex;
  align-items: center;
  border-right: 1px solid #ccc;
}

.set-cost-input {
  flex: 1;
  padding: 10px 12px;
  border: none;
  outline: none;
  font-size: 15px;
  color: #333;
}

.set-cost-input::-webkit-outer-spin-button,
.set-cost-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}

.set-cost-btn {
  padding: 10px 20px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
}

.set-cost-btn:hover:not(:disabled) {
  background: #ef9137;
}

.set-cost-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.set-cost-preview {
  font-size: 13px;
  color: #ef9137;
  font-weight: 600;
  margin: 8px 0 0;
}

.set-cost-error {
  font-size: 13px;
  color: #dc3545;
  margin: 8px 0 0;
}

.set-cost-success {
  font-size: 13px;
  color: #155724;
  font-weight: 600;
  margin: 8px 0 0;
}

.driver-select {
  flex: 1;
  padding: 10px 12px;
  border: 1.5px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  outline: none;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s;
}

.driver-select:focus {
  border-color: #113768;
}

.assigned-driver-info {
  font-size: 14px;
  color: #113768;
  margin: 4px 0 0;
}

/* Page Toast */
.page-toast {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 9999;
  padding: 14px 22px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  pointer-events: none;
}

.page-toast--success {
  background: #155724;
  color: #fff;
}

.page-toast--error {
  background: #dc3545;
  color: #fff;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Filter Bar */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-end;
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 20px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 140px;
}

.filter-label {
  font-size: 11px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.filter-input {
  padding: 8px 10px;
  border: 1.5px solid #ddd;
  border-radius: 7px;
  font-size: 13px;
  color: #333;
  background: #fafafa;
  outline: none;
  transition: border-color 0.2s;
}

.filter-input:focus {
  border-color: #113768;
  background: #fff;
}

.clear-filter-btn {
  padding: 8px 16px;
  background: #f0f0f0;
  color: #555;
  border: none;
  border-radius: 7px;
  font-size: 13px;
  cursor: pointer;
  align-self: flex-end;
  transition: background 0.2s;
}

.clear-filter-btn:hover {
  background: #ddd;
}

/* Multi-phone inputs */
.multi-phone-row {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}

.remove-phone-btn {
  background: #f8d7da;
  color: #721c24;
  border: none;
  border-radius: 6px;
  width: 30px;
  height: 30px;
  font-size: 13px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s;
}

.remove-phone-btn:hover {
  background: #f5c6cb;
}

.add-phone-btn {
  background: none;
  border: 1.5px dashed #ccc;
  border-radius: 7px;
  color: #666;
  font-size: 13px;
  padding: 7px 12px;
  cursor: pointer;
  width: 100%;
  transition: border-color 0.2s, color 0.2s;
}

.add-phone-btn:hover {
  border-color: #113768;
  color: #113768;
}

/* Driver Action Dropdown */
.action-menu-wrapper {
  position: relative;
  display: inline-block;
}

.dots-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  border-radius: 6px;
  transition: background 0.2s;
}

.dots-btn:hover {
  background: #f0f0f0;
}

.dots-btn span {
  display: block;
  width: 4px;
  height: 4px;
  background: #555;
  border-radius: 50%;
}

.action-dropdown {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  min-width: 130px;
  z-index: 500;
  overflow: hidden;
  border: 1px solid #eee;
}

.action-dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 14px;
  background: none;
  border: none;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s;
}

.action-dropdown-item:hover {
  background: #f5f5f5;
}

.action-dropdown-delete {
  color: #dc3545;
}

.action-dropdown-delete:hover {
  background: #fff0f0;
}

/* Add Driver Button */
.add-driver-btn {
  padding: 10px 20px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
}

.add-driver-btn:hover {
  background: #d47d2a;
}

/* Add Driver Form */
.add-driver-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-field label {
  font-size: 12px;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.form-input {
  padding: 10px 12px;
  border: 1.5px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: #113768;
}

.form-row-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 1200px) {
  .sidebar {
    width: 220px;
  }

  .content-area {
    margin-left: 220px;
    padding: 30px 20px;
  }

  .dashboard-header h1 {
    font-size: 24px;
  }

  .bookings-table {
    font-size: 13px;
  }

  .bookings-table th,
  .bookings-table td {
    padding: 12px 12px;
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 180px;
  }

  .content-area {
    margin-left: 180px;
    padding: 20px;
  }

  .nav-label {
    display: none;
  }

  .nav-item {
    padding: 12px 14px;
    justify-content: center;
  }

  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .dashboard-header h1 {
    font-size: 20px;
  }

  .refresh-btn {
    width: 100%;
  }

  .location-cell {
    max-width: 120px;
  }

  .bookings-table {
    font-size: 12px;
  }

  .bookings-table th,
  .bookings-table td {
    padding: 10px;
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 30px 20px;
  }

  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .logo-area {
    padding: 12px 16px;
    border-bottom: none;
  }

  .logo-area h2 {
    display: none;
  }

  .sidebar-nav {
    flex-direction: row;
    padding: 0 16px;
    overflow-x: auto;
    gap: 0;
  }

  .nav-item {
    padding: 12px 12px;
    border-right: none;
    border-bottom: 2px solid transparent;
    flex: 0 0 auto;
  }

  .nav-active {
    background: none;
    border-right: none;
    border-bottom: 2px solid #ef9137;
    color: #ef9137;
  }

  .content-area {
    margin-left: 0;
    padding: 16px;
  }

  .dashboard-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }

  .refresh-btn {
    width: 100%;
  }

  .location-cell {
    max-width: 80px;
  }

  .bookings-table {
    font-size: 11px;
  }

  .bookings-table th,
  .bookings-table td {
    padding: 8px;
  }

  .modal-card {
    padding: 20px;
  }
}

/* ── Event Activity Charts & Lists ────────────────── */
.ea-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.ea-stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 1px 6px rgba(17, 55, 104, 0.07);
}

.ea-stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ea-stat-label {
  font-size: 12px;
  color: #888;
  margin: 0 0 3px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.ea-stat-value {
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.ea-charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 32px;
}

.ea-chart-card {
  background: #fff;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 1px 8px rgba(17, 55, 104, 0.07);
}

.ea-chart-card--wide {
  grid-column: 1 / -1;
}

.ea-chart-title {
  font-family: "Lexend", sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 16px;
}

.ea-chart-wrap {
  position: relative;
}

.chart-empty {
  text-align: center;
  color: #bbb;
  font-size: 13px;
  padding: 20px 0;
}

.ea-section-title {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 14px;
}

.ea-activity-list {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 6px rgba(17, 55, 104, 0.06);
  overflow: hidden;
}

.ea-activity-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid #f5f5f5;
}

.ea-activity-row:last-child {
  border-bottom: none;
}

.ea-activity-icon {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ea-activity-body {
  flex: 1;
  min-width: 0;
}

.ea-activity-title {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ea-activity-sub {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.ea-activity-time {
  font-size: 11px;
  color: #bbb;
  white-space: nowrap;
  flex-shrink: 0;
}

.ea-badge {
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
  white-space: nowrap;
  flex-shrink: 0;
}

.ea-badge--green { background: #e8f8ee; color: #1a8c40; }
.ea-badge--blue  { background: #e8f0fb; color: #113768; }
.ea-badge--yellow{ background: #fff8e6; color: #b07c00; }
.ea-badge--red   { background: #fff0f0; color: #cc2222; }
.ea-badge--grey  { background: #f0f0f0; color: #777; }

/* People tables (coordinators + members) */
.ea-people-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.ea-people-count {
  background: #eaf0ff;
  color: #113768;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
}

.ea-people-table-wrap {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(17, 55, 104, 0.08);
}

.ea-people-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.ea-people-table th {
  background: #f4f7fb;
  color: #113768;
  font-weight: 700;
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid rgba(17, 55, 104, 0.1);
  white-space: nowrap;
}

.ea-people-table td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0f0f0;
  vertical-align: middle;
}

.ea-people-table tbody tr:last-child td { border-bottom: none; }

.ea-people-table tbody tr:hover { background: #fafbff; }

.ea-name-pill {
  font-weight: 600;
  color: #1a2a40;
}

.ea-muted {
  color: #6b7280;
  font-size: 12.5px;
}

.ea-view-more-btn {
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}
.ea-view-more-btn:hover { background: #ef9137; }

/* Expanded subscriber sub-table */
.ea-subs-expand-row td {
  background: #f8faff;
  padding: 16px 20px;
}

.ea-subs-summary {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #444;
  margin-bottom: 12px;
}

.ea-subs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(17, 55, 104, 0.08);
}

.ea-subs-table th {
  background: #eef2fa;
  color: #113768;
  font-weight: 700;
  padding: 8px 12px;
  text-align: left;
  white-space: nowrap;
}

.ea-subs-table td {
  padding: 8px 12px;
  border-top: 1px solid #f0f0f0;
  vertical-align: middle;
}

.ea-session-key {
  background: #eaf0ff;
  color: #113768;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: monospace;
}

.ea-inline-loading, .ea-inline-empty {
  color: #888;
  font-size: 13px;
  padding: 8px 0;
}

@media screen and (max-width: 1024px) {
  .ea-stats-grid { grid-template-columns: repeat(2, 1fr); }
  .ea-charts-grid { grid-template-columns: 1fr; }
}
</style>
