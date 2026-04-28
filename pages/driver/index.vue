<template>
  <div class="driver-app">
    <div class="driver-container">
      <!-- Header -->
      <header class="driver-header">
        <div class="header-left">
          <img src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg" alt="Transplify" class="header-logo" />
          <div>
            <h2 class="header-name">{{ driverProfile?.full_name || 'Driver' }}</h2>
            <span class="header-service-types" v-if="driverProfile?.service_types?.length">
              {{ driverProfile.service_types.join(' · ') }}
            </span>
            <span class="header-status" :class="{ 'status-online': isOnline }">{{ isOnline ? 'Online' : 'Offline' }}</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="icon-btn" @click="navigateTo('/driver/profile')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="icon-btn" @click="handleLogout">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </header>

      <!-- Online Toggle -->
      <div class="online-toggle-section">
        <div class="toggle-card" @click="isOnline = !isOnline">
          <div class="toggle-text">
            <span class="toggle-label">{{ isOnline ? 'You are online' : 'You are offline' }}</span>
            <span class="toggle-sub">{{ isOnline ? 'Receiving trip requests' : 'Go online to see trips' }}</span>
          </div>
          <div class="toggle-switch" :class="{ 'toggle-on': isOnline }">
            <div class="toggle-knob"></div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button :class="['tab', { active: activeTab === 'available' }]" @click="activeTab = 'available'; fetchTrips()">
          Available <span class="tab-count" v-if="availableTrips.length">{{ availableTrips.length }}</span>
        </button>
        <button :class="['tab', { active: activeTab === 'my-trips' }]" @click="activeTab = 'my-trips'; fetchMyTrips()">
          My Trips <span class="tab-count" v-if="myTrips.length">{{ myTrips.length }}</span>
        </button>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="state-msg">Loading trips...</div>

      <!-- Available Trips -->
      <div v-else-if="activeTab === 'available'">
        <div v-if="!isOnline" class="state-msg">
          <p>Go online to see available trips</p>
        </div>
        <div v-else-if="availableTrips.length === 0" class="state-msg">
          <p>No available trips right now</p>
          <span class="state-sub">New trip requests will appear here</span>
        </div>
        <div v-else class="trip-list">
          <div v-for="trip in availableTrips" :key="trip.id" class="trip-card" @click="navigateTo(`/driver/trip/${trip.id}`)">
            <div class="trip-card-header">
              <span class="trip-vehicle">{{ trip.vehicle_name }}</span>
              <span class="trip-fare">{{ formatCurrency(Math.round((trip.fare_min || trip.estimated_fare) * 0.8)) }}</span>
            </div>

            <div class="trip-route">
              <div class="route-row">
                <span class="dot pickup"></span>
                <span class="route-text">{{ truncate(trip.pickup_location, 45) }}</span>
              </div>
              <div class="route-connector"></div>
              <div class="route-row">
                <span class="dot dropoff"></span>
                <span class="route-text">{{ truncate(trip.dropoff_location, 45) }}</span>
              </div>
            </div>

            <div class="trip-meta">
              <span>{{ formatDate(trip.departure_date) }}</span>
              <span>{{ formatTime(trip.departure_time) }}</span>
              <span>{{ trip.number_of_vehicles }} bus{{ trip.number_of_vehicles > 1 ? 'es' : '' }}</span>
            </div>

            <div v-if="trip.my_response" class="trip-response-badge" :class="`response-${trip.my_response.status}`">
              {{ trip.my_response.status === 'accepted' ? 'Accepted' : trip.my_response.status === 'declined' ? 'Declined' : `Counter: ${formatCurrency(trip.my_response.proposed_price)}` }}
            </div>

            <div class="trip-actions" v-if="!trip.my_response" @click.stop>
              <button class="btn-accept" @click="respondToTrip(trip.id, 'accepted')">Accept</button>
              <button class="btn-decline" @click="respondToTrip(trip.id, 'declined')">Decline</button>
              <button class="btn-counter" @click="openCounterOffer(trip)">Counter</button>
            </div>
          </div>
        </div>
      </div>

      <!-- My Trips -->
      <div v-else-if="activeTab === 'my-trips'">
        <div v-if="myTrips.length === 0" class="state-msg">
          <p>No assigned trips yet</p>
          <span class="state-sub">Trips you've been assigned will appear here</span>
        </div>
        <div v-else class="trip-list">
          <div v-for="trip in myTrips" :key="trip.id" class="trip-card" @click="navigateTo(`/driver/trip/${trip.id}`)">
            <div class="trip-card-header">
              <span class="trip-vehicle">{{ trip.vehicle_name }}</span>
              <span :class="['trip-status', `status-${trip.status}`]">{{ trip.status }}</span>
            </div>

            <div class="trip-route">
              <div class="route-row">
                <span class="dot pickup"></span>
                <span class="route-text">{{ truncate(trip.pickup_location, 45) }}</span>
              </div>
              <div class="route-connector"></div>
              <div class="route-row">
                <span class="dot dropoff"></span>
                <span class="route-text">{{ truncate(trip.dropoff_location, 45) }}</span>
              </div>
            </div>

            <div class="trip-meta">
              <span>{{ formatDate(trip.departure_date) }}</span>
              <span>{{ formatTime(trip.departure_time) }}</span>
              <span v-if="trip.agreed_price">{{ formatCurrency(trip.agreed_price) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Counter Offer Modal -->
      <div v-if="showCounterModal" class="modal-overlay" @click="showCounterModal = false">
        <div class="counter-modal" @click.stop>
          <h3>Counter Offer</h3>
          <p class="counter-info">Fare estimate: {{ formatCurrency(counterTrip?.fare_min || counterTrip?.estimated_fare) }} — {{ formatCurrency(counterTrip?.fare_max || counterTrip?.estimated_fare) }}</p>
          <div class="input-group">
            <label class="field-label">Your price (NGN)</label>
            <input v-model.number="counterPrice" type="number" placeholder="Enter your price" class="form-input" />
          </div>
          <div class="input-group">
            <label class="field-label">Note (optional)</label>
            <input v-model="counterNote" type="text" placeholder="Any message for the customer" class="form-input" />
          </div>
          <div class="modal-actions">
            <button class="btn-submit-counter" @click="submitCounterOffer" :disabled="!counterPrice || isResponding">
              {{ isResponding ? 'Submitting...' : 'Submit Offer' }}
            </button>
            <button class="btn-cancel-modal" @click="showCounterModal = false">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const supabase = useSupabaseClient()

const driverProfile = ref(null)
const isLoading = ref(true)
const isOnline = ref(true)
const isResponding = ref(false)
const activeTab = ref('available')
const availableTrips = ref([])
const myTrips = ref([])

// Counter offer modal
const showCounterModal = ref(false)
const counterTrip = ref(null)
const counterPrice = ref(null)
const counterNote = ref('')

onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.user) {
    navigateTo('/driver/login')
    return
  }

  try {
    const profile = await $fetch('/api/driver/profile', { params: { user_id: session.user.id } })
    driverProfile.value = profile
    await fetchTrips()
  } catch {
    navigateTo('/driver/login')
  }
})

const fetchTrips = async () => {
  if (!driverProfile.value?.id) return
  isLoading.value = true
  try {
    const data = await $fetch('/api/driver/available-trips', {
      params: { driver_id: driverProfile.value.id },
    })
    availableTrips.value = data || []
  } catch (error) {
    console.error('Error fetching trips:', error)
  } finally {
    isLoading.value = false
  }
}

const fetchMyTrips = async () => {
  if (!driverProfile.value?.id) return
  isLoading.value = true
  try {
    const data = await $fetch('/api/driver/my-trips', {
      params: { driver_id: driverProfile.value.id },
    })
    myTrips.value = data || []
  } catch (error) {
    console.error('Error fetching my trips:', error)
  } finally {
    isLoading.value = false
  }
}

const respondToTrip = async (bookingId, status) => {
  if (!driverProfile.value?.id) return
  isResponding.value = true
  try {
    await $fetch('/api/driver/respond', {
      method: 'POST',
      body: {
        booking_id: bookingId,
        driver_id: driverProfile.value.id,
        status,
      },
    })
    await fetchTrips()
  } catch (error) {
    if (error.statusCode === 409) {
      alert(error.data?.statusMessage || 'This trip has already been taken.')
      await fetchTrips()
    } else {
      console.error('Error responding:', error)
      alert('Failed to respond. Please try again.')
    }
  } finally {
    isResponding.value = false
  }
}

const openCounterOffer = (trip) => {
  counterTrip.value = trip
  counterPrice.value = trip.estimated_fare
  counterNote.value = ''
  showCounterModal.value = true
}

const submitCounterOffer = async () => {
  if (!counterTrip.value || !counterPrice.value) return
  isResponding.value = true
  try {
    await $fetch('/api/driver/respond', {
      method: 'POST',
      body: {
        booking_id: counterTrip.value.id,
        driver_id: driverProfile.value.id,
        status: 'counter_offer',
        proposed_price: counterPrice.value,
        driver_note: counterNote.value,
      },
    })
    showCounterModal.value = false
    await fetchTrips()
  } catch (error) {
    console.error('Error submitting counter offer:', error)
    alert('Failed to submit offer.')
  } finally {
    isResponding.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  navigateTo('/driver/login')
}

const formatCurrency = (amount) => {
  if (!amount) return '---'
  return '\u20A6' + Number(amount).toLocaleString('en-NG')
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}

const formatTime = (timeStr) => {
  if (!timeStr) return '-'
  const [h, m] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')}${period}`
}

const truncate = (str, len) => {
  if (!str) return '-'
  return str.length > len ? str.substring(0, len) + '...' : str
}
</script>

<style scoped>
.driver-app {
  min-height: 100vh;
  background: #0f1b2d;
}

.driver-container {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  min-height: 100vh;
}

/* Header */
.driver-header {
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

.header-name {
  font-size: 16px;
  font-weight: 700;
  margin: 0;
  color: #fff;
}

.header-service-types {
  font-size: 11px;
  color: #ef9137;
  font-weight: 600;
  display: block;
}

.header-status {
  font-size: 12px;
  color: #aaa;
}

.header-status.status-online { color: #4ade80; }

.header-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  background: rgba(255,255,255,0.15);
  border: none;
  color: #fff;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.icon-btn:hover { background: rgba(255,255,255,0.25); }

/* Online Toggle */
.online-toggle-section { padding: 16px 20px; }

.toggle-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.toggle-card:hover { background: #eef4ff; }

.toggle-text { display: flex; flex-direction: column; }
.toggle-label { font-size: 15px; font-weight: 600; color: #113768; }
.toggle-sub { font-size: 12px; color: #888; margin-top: 2px; }

.toggle-switch {
  width: 50px;
  height: 28px;
  background: #ddd;
  border-radius: 14px;
  position: relative;
  transition: background 0.3s;
}

.toggle-switch.toggle-on { background: #22c55e; }

.toggle-knob {
  width: 22px;
  height: 22px;
  background: #fff;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.3s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}

.toggle-on .toggle-knob { transform: translateX(22px); }

/* Tabs */
.tabs {
  display: flex;
  padding: 0 20px;
  border-bottom: 1px solid #eee;
}

.tab {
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.tab.active { color: #113768; border-bottom-color: #113768; }

.tab-count {
  background: #ef9137;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 10px;
}

/* State messages */
.state-msg {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
  color: #999;
  font-size: 15px;
  text-align: center;
}

.state-msg p { margin: 0; }
.state-sub { font-size: 13px; color: #bbb; margin-top: 4px; }

/* Trip List */
.trip-list {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* Trip Card */
.trip-card {
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.trip-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }

.trip-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.trip-vehicle {
  font-size: 13px;
  font-weight: 700;
  color: #113768;
  background: #eef4ff;
  padding: 4px 12px;
  border-radius: 6px;
}

.trip-fare {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
}

.trip-status {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: capitalize;
}

.status-pending { background: #fff3cd; color: #856404; }
.status-confirmed { background: #d4edda; color: #155724; }
.status-completed { background: #d1ecf1; color: #0c5460; }
.status-cancelled { background: #f8d7da; color: #721c24; }

/* Route */
.trip-route { margin-bottom: 12px; }

.route-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot.pickup { background: #22c55e; }
.dot.dropoff { background: #3b82f6; }

.route-connector {
  width: 2px;
  height: 12px;
  background: #ddd;
  margin-left: 3px;
}

.route-text {
  font-size: 13px;
  color: #333;
  flex: 1;
}

/* Meta */
.trip-meta {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: #888;
}

/* Response badge */
.trip-response-badge {
  margin-top: 10px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.response-accepted { background: #d4edda; color: #155724; }
.response-declined { background: #f8d7da; color: #721c24; }
.response-counter_offer { background: #fff3cd; color: #856404; }

/* Trip Actions */
.trip-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.btn-accept, .btn-decline, .btn-counter {
  flex: 1;
  padding: 10px 0;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
}

.btn-accept { background: #22c55e; color: #fff; }
.btn-decline { background: #f8d7da; color: #721c24; }
.btn-counter { background: #113768; color: #fff; }

.btn-accept:hover, .btn-decline:hover, .btn-counter:hover { opacity: 0.85; }

/* Counter Offer Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.counter-modal {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 380px;
}

.counter-modal h3 {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
  text-align: center;
}

.counter-info {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin: 0 0 20px;
}

.input-group { margin-bottom: 14px; }

.field-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
  color: #333;
  outline: none;
  box-sizing: border-box;
}

.form-input:focus { border-color: #113768; }

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.btn-submit-counter {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-submit-counter:hover { background: #ef9137; }
.btn-submit-counter:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-cancel-modal {
  width: 100%;
  padding: 12px;
  background: transparent;
  color: #666;
  border: none;
  font-size: 14px;
  cursor: pointer;
}
</style>
