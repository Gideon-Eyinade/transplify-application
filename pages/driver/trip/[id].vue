<template>
  <div class="driver-app">
    <div class="driver-container">
      <!-- Header -->
      <header class="page-header">
        <button class="back-btn" @click="navigateTo('/driver')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <h2 class="page-title">Trip Details</h2>
        <div style="width: 36px;"></div>
      </header>

      <div v-if="isLoading" class="loading-state">Loading trip details...</div>

      <div v-else-if="!booking" class="loading-state">Trip not found</div>

      <div v-else class="detail-content">
        <!-- Status Banner -->
        <div class="status-banner" :class="`banner-${booking.status}`">
          <span class="banner-label">{{ booking.status === 'pending' ? 'Awaiting Assignment' : booking.status === 'confirmed' ? 'Confirmed' : booking.status === 'completed' ? 'Completed' : 'Cancelled' }}</span>
        </div>

        <!-- Driver Earnings -->
        <div class="payout-section">
          <p class="payout-label">Your Earnings</p>
          <h2 class="payout-value">{{ formatCurrency(driverPayout) }}</h2>
        </div>

        <!-- Route -->
        <div class="route-section">
          <div class="route-row">
            <span class="dot pickup"></span>
            <div class="route-info">
              <span class="route-label">Pickup</span>
              <span class="route-address">{{ booking.pickup_location }}</span>
            </div>
          </div>
          <div class="route-line"></div>
          <div class="route-row">
            <span class="dot dropoff"></span>
            <div class="route-info">
              <span class="route-label">Dropoff</span>
              <span class="route-address">{{ booking.dropoff_location }}</span>
            </div>
          </div>
        </div>

        <!-- Trip Info -->
        <div class="info-section">
          <div class="info-grid">
            <div class="info-item">
              <p class="info-label">Vehicle</p>
              <p class="info-value">{{ booking.vehicle_name }}</p>
            </div>
            <div class="info-item">
              <p class="info-label">Quantity</p>
              <p class="info-value">{{ booking.number_of_vehicles }} bus{{ booking.number_of_vehicles > 1 ? 'es' : '' }}</p>
            </div>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <p class="info-label">Departure</p>
              <p class="info-value">{{ formatDate(booking.departure_date) }}</p>
              <p class="info-sub">{{ formatTime(booking.departure_time) }}</p>
            </div>
            <div class="info-item">
              <p class="info-label">Return</p>
              <p class="info-value">{{ formatDate(booking.return_date) }}</p>
              <p class="info-sub">{{ formatTime(booking.return_time) }}</p>
            </div>
          </div>
        </div>

        <!-- My Response -->
        <div v-if="myResponse" class="response-section">
          <h3 class="section-title">Your Response</h3>
          <div class="response-card" :class="`response-${myResponse.status}`">
            <span class="response-status">
              {{ myResponse.status === 'accepted' ? 'Accepted at estimate' : myResponse.status === 'declined' ? 'Declined' : 'Counter Offer' }}
            </span>
            <span v-if="myResponse.proposed_price" class="response-price">{{ formatCurrency(myResponse.proposed_price) }}</span>
            <span v-if="myResponse.driver_note" class="response-note">{{ myResponse.driver_note }}</span>
          </div>
        </div>

        <!-- Actions (if no response yet and booking is pending) -->
        <div v-if="!myResponse && booking.status === 'pending'" class="actions-section">
          <h3 class="section-title">Respond to this trip</h3>
          <div class="action-buttons">
            <button class="btn-accept-large" @click="respond('accepted')" :disabled="isResponding">
              {{ isResponding ? 'Submitting...' : 'Accept Trip' }}
            </button>
            <button class="btn-decline-large" @click="respond('declined')" :disabled="isResponding">Decline</button>
          </div>

          <div class="counter-section">
            <p class="counter-label">Or make a counter offer:</p>
            <div class="counter-form">
              <input v-model.number="counterPrice" type="number" placeholder="Your price (NGN)" class="form-input" />
              <input v-model="counterNote" type="text" placeholder="Note (optional)" class="form-input" />
              <button class="btn-counter-large" @click="respond('counter_offer')" :disabled="!counterPrice || isResponding">
                Submit Counter Offer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const supabase = useSupabaseClient()

const booking = ref(null)
const myResponse = ref(null)
const driverProfile = ref(null)
const isLoading = ref(true)
const isResponding = ref(false)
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
    await fetchTrip()
  } catch {
    navigateTo('/driver/login')
  }
})

const fetchTrip = async () => {
  isLoading.value = true
  try {
    // Fetch booking using supabase client (service role via server would be better but this works)
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', route.params.id)
      .single()

    if (error) throw error
    booking.value = data

    // Fetch my response
    if (driverProfile.value?.id) {
      const { data: resData } = await supabase
        .from('driver_responses')
        .select('*')
        .eq('booking_id', route.params.id)
        .eq('driver_id', driverProfile.value.id)
        .single()
      myResponse.value = resData
    }
  } catch (error) {
    console.error('Error fetching trip:', error)
  } finally {
    isLoading.value = false
  }
}

const respond = async (status) => {
  if (!driverProfile.value?.id) return
  if (status === 'counter_offer' && !counterPrice.value) return

  isResponding.value = true
  try {
    await $fetch('/api/driver/respond', {
      method: 'POST',
      body: {
        booking_id: route.params.id,
        driver_id: driverProfile.value.id,
        status,
        proposed_price: status === 'counter_offer' ? counterPrice.value : null,
        driver_note: counterNote.value || null,
      },
    })
    await fetchTrip()
  } catch (error) {
    if (error.statusCode === 409) {
      alert(error.data?.statusMessage || 'This trip has already been taken.')
      await fetchTrip()
    } else {
      console.error('Error responding:', error)
      alert('Failed to respond')
    }
  } finally {
    isResponding.value = false
  }
}

const driverPayout = computed(() => {
  if (!booking.value) return null
  const base = booking.value.fare_min || booking.value.estimated_fare
  return base ? Math.round(base * 0.8) : null
})

const formatCurrency = (amount) => {
  if (!amount) return '---'
  return '\u20A6' + Number(amount).toLocaleString('en-NG')
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-NG', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

const formatTime = (timeStr) => {
  if (!timeStr) return '-'
  const [h, m] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${period}`
}
</script>

<style scoped>
.driver-app { min-height: 100vh; background: #0f1b2d; }
.driver-container { max-width: 500px; margin: 0 auto; background: #fff; min-height: 100vh; }

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
  background: #113768;
  color: #fff;
}

.back-btn {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  color: #fff;
  border: none;
  cursor: pointer;
}

.page-title { font-size: 18px; font-weight: 700; margin: 0; color: #fff; }

.loading-state {
  display: flex; align-items: center; justify-content: center;
  padding: 80px 20px;
  color: #999; font-size: 15px;
}

.detail-content { padding: 0 20px 40px; }

/* Status Banner */
.status-banner {
  padding: 12px 16px;
  border-radius: 12px;
  text-align: center;
  margin: 16px 0;
  font-weight: 600;
  font-size: 14px;
}

.banner-pending { background: #fff3cd; color: #856404; }
.banner-confirmed { background: #d4edda; color: #155724; }
.banner-completed { background: #d1ecf1; color: #0c5460; }
.banner-cancelled { background: #f8d7da; color: #721c24; }

/* Driver Earnings */
.payout-section {
  background: #eef9f2;
  border: 1.5px solid #22c55e;
  border-radius: 14px;
  padding: 16px;
  text-align: center;
  margin-bottom: 20px;
}
.payout-label { font-size: 12px; color: #16a34a; font-weight: 600; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.5px; }
.payout-value { font-size: 28px; font-weight: 800; color: #16a34a; margin: 0; }

/* Route */
.route-section {
  background: #f8f9fa;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 20px;
}

.route-row { display: flex; align-items: flex-start; gap: 12px; padding: 6px 0; }
.dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; }
.dot.pickup { background: #22c55e; }
.dot.dropoff { background: #3b82f6; }
.route-line { width: 2px; height: 16px; background: #ddd; margin-left: 4px; }
.route-info { flex: 1; }
.route-label { font-size: 11px; color: #888; display: block; }
.route-address { font-size: 14px; color: #333; line-height: 1.4; }

/* Info Grid */
.info-section { margin-bottom: 20px; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.info-item { background: #f8f9fa; padding: 12px; border-radius: 10px; }
.info-label { font-size: 11px; color: #888; margin: 0 0 4px; }
.info-value { font-size: 14px; font-weight: 600; color: #113768; margin: 0; }
.info-sub { font-size: 12px; color: #666; margin: 2px 0 0; }

/* Response Section */
.section-title { font-size: 16px; font-weight: 700; color: #113768; margin: 0 0 12px; }

.response-section { margin-bottom: 20px; }

.response-card {
  padding: 14px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.response-card.response-accepted { background: #d4edda; }
.response-card.response-declined { background: #f8d7da; }
.response-card.response-counter_offer { background: #fff3cd; }

.response-status { font-size: 14px; font-weight: 600; }
.response-price { font-size: 18px; font-weight: 700; color: #113768; }
.response-note { font-size: 13px; color: #666; font-style: italic; }

/* Actions */
.actions-section { margin-bottom: 20px; }

.action-buttons { display: flex; gap: 10px; margin-bottom: 20px; }

.btn-accept-large, .btn-decline-large {
  flex: 1;
  padding: 14px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
}

.btn-accept-large { background: #22c55e; color: #fff; }
.btn-accept-large:hover { background: #16a34a; }
.btn-decline-large { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }

.btn-accept-large:disabled, .btn-decline-large:disabled { opacity: 0.6; cursor: not-allowed; }

.counter-section {
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.counter-label { font-size: 14px; color: #666; margin: 0 0 12px; }

.counter-form { display: flex; flex-direction: column; gap: 10px; }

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

.btn-counter-large {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-counter-large:hover { background: #ef9137; }
.btn-counter-large:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
