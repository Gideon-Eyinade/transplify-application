<template>
  <div class="driver-app">
    <div class="driver-container">

      <!-- View Mode -->
      <div v-if="!isEditing">
        <header class="page-header">
          <button class="back-btn" @click="navigateTo('/driver')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <h2 class="page-title">Profile</h2>
          <div style="width: 36px;"></div>
        </header>

        <div class="user-info-section">
          <div class="avatar">
            <span>{{ initials }}</span>
          </div>
          <h3 class="user-name">{{ driverProfile?.full_name || 'Driver' }}</h3>
          <p class="user-email">{{ userEmail }}</p>
          <div class="service-tags" v-if="driverProfile?.service_types?.length">
            <span class="service-tag" v-for="st in driverProfile.service_types" :key="st">{{ st }}</span>
          </div>
        </div>

        <div class="menu-section">
          <p class="menu-section-title">Personal</p>
          <button class="menu-item" @click="startEditing">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="#113768" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="#113768" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Edit profile info</span>
            <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6L15 12L9 18" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>

        <div class="menu-section">
          <p class="menu-section-title">Vehicle</p>
          <div class="info-row" v-if="driverProfile?.vehicle_description">
            <span class="info-label">Description</span>
            <span class="info-value">{{ driverProfile.vehicle_description }}</span>
          </div>
          <div class="info-row" v-if="driverProfile?.vehicle_plate">
            <span class="info-label">Plate Number</span>
            <span class="info-value">{{ driverProfile.vehicle_plate }}</span>
          </div>
          <div class="info-row" v-if="driverProfile?.phone">
            <span class="info-label">Phone</span>
            <span class="info-value">{{ driverProfile.phone }}</span>
          </div>
        </div>

        <div class="menu-section">
          <button class="menu-item logout-item" @click="handleLogout">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#dc3545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="16,17 21,12 16,7" stroke="#dc3545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="#dc3545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <!-- Edit Mode -->
      <div v-else>
        <header class="page-header">
          <button class="back-btn" @click="isEditing = false">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <h2 class="page-title">Edit Profile</h2>
          <div style="width: 36px;"></div>
        </header>

        <div class="edit-section">
          <div class="edit-avatar">
            <div class="avatar avatar-large"><span>{{ initials }}</span></div>
          </div>

          <div class="edit-form">
            <div class="field">
              <label>Full name</label>
              <input v-model="editForm.fullName" type="text" class="field-input" placeholder="Full name" />
            </div>
            <div class="field">
              <label>Phone number</label>
              <input v-model="editForm.phone" type="tel" class="field-input" placeholder="Enter phone number" />
            </div>
            <div class="field">
              <label>Email address</label>
              <input :value="userEmail" type="email" class="field-input field-disabled" disabled />
            </div>

            <p v-if="saveError" class="error-msg">{{ saveError }}</p>
            <p v-if="saveSuccess" class="success-msg">{{ saveSuccess }}</p>

            <button class="save-btn" @click="saveProfile" :disabled="isSaving">
              {{ isSaving ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const supabase = useSupabaseClient()
const isEditing = ref(false)
const isSaving = ref(false)
const saveError = ref('')
const saveSuccess = ref('')

const driverProfile = ref(null)
const userEmail = ref('')

const editForm = reactive({
  fullName: '',
  phone: '',
})

const initials = computed(() => {
  const name = driverProfile.value?.full_name || ''
  if (!name) return '?'
  const parts = name.trim().split(' ')
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return parts[0][0]?.toUpperCase() || '?'
})

const startEditing = () => {
  editForm.fullName = driverProfile.value?.full_name || ''
  editForm.phone = driverProfile.value?.phone || ''
  isEditing.value = true
}

const saveProfile = async () => {
  saveError.value = ''
  saveSuccess.value = ''

  if (!editForm.fullName.trim()) {
    saveError.value = 'Full name is required'
    return
  }

  isSaving.value = true
  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) throw new Error('Not authenticated')

    await $fetch('/api/profile', {
      method: 'PUT',
      body: {
        user_id: session.user.id,
        full_name: editForm.fullName.trim(),
        phone: editForm.phone.trim(),
      },
    })

    // Update local driver profile state
    driverProfile.value = {
      ...driverProfile.value,
      full_name: editForm.fullName.trim(),
      phone: editForm.phone.trim(),
    }

    saveSuccess.value = 'Profile updated successfully'
    setTimeout(() => {
      saveSuccess.value = ''
      isEditing.value = false
    }, 1500)
  } catch (error) {
    saveError.value = error.data?.statusMessage || error.message || 'Failed to update profile'
  } finally {
    isSaving.value = false
  }
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  navigateTo('/driver/login')
}

onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.user) {
    navigateTo('/driver/login')
    return
  }

  userEmail.value = session.user.email || ''

  try {
    const profile = await $fetch('/api/driver/profile', { params: { user_id: session.user.id } })
    driverProfile.value = profile
  } catch {
    navigateTo('/driver/login')
  }
})
</script>

<style scoped>
.driver-app { min-height: 100vh; background: #0f1b2d; }
.driver-container { max-width: 500px; margin: 0 auto; background: #fff; min-height: 100vh; padding-bottom: 40px; }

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
  color: #fff; border: none; cursor: pointer;
}

.page-title { font-size: 18px; font-weight: 700; margin: 0; color: #fff; }

/* User Info */
.user-info-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28px 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.avatar {
  width: 72px; height: 72px;
  border-radius: 50%;
  background: #113768;
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 26px; font-weight: 700;
  margin-bottom: 12px;
}

.avatar-large { width: 88px; height: 88px; font-size: 32px; }

.user-name { font-size: 20px; font-weight: 700; color: #1a1a1a; margin: 0 0 4px; }
.user-email { font-size: 13px; color: #888; margin: 0 0 12px; }

.service-tags { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.service-tag {
  background: #eef4ff; color: #113768;
  font-size: 12px; font-weight: 600;
  padding: 4px 12px; border-radius: 20px;
}

/* Menu */
.menu-section { padding: 16px 20px; border-bottom: 1px solid #f5f5f5; }

.menu-section-title {
  font-size: 11px; font-weight: 600; color: #999;
  text-transform: uppercase; letter-spacing: 0.5px;
  margin: 0 0 8px;
}

.menu-item {
  width: 100%; display: flex; align-items: center; gap: 14px;
  padding: 14px 0; background: none; border: none;
  border-bottom: 1px solid #f5f5f5; cursor: pointer;
  font-size: 15px; color: #333; text-align: left;
  transition: background 0.15s;
}

.menu-item:hover { background: #f9f9f9; }
.menu-item:last-child { border-bottom: none; }
.menu-item .chevron { margin-left: auto; }
.logout-item span { color: #dc3545; }

.info-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 0; border-bottom: 1px solid #f5f5f5;
  font-size: 14px;
}
.info-row:last-child { border-bottom: none; }
.info-label { color: #888; font-size: 13px; }
.info-value { color: #333; font-weight: 500; text-align: right; max-width: 60%; }

/* Edit */
.edit-section { padding: 24px 20px; }
.edit-avatar { display: flex; justify-content: center; margin-bottom: 28px; }
.edit-form { display: flex; flex-direction: column; gap: 18px; }

.field label { display: block; font-size: 13px; font-weight: 600; color: #555; margin-bottom: 6px; }

.field-input {
  width: 100%; padding: 14px 16px;
  border: 1.5px solid #ddd; border-radius: 12px;
  font-size: 15px; color: #333; background: #fff;
  outline: none; transition: border-color 0.2s;
  box-sizing: border-box;
}

.field-input:focus { border-color: #113768; }
.field-disabled { background: #f5f5f5; color: #999; cursor: not-allowed; }

.error-msg { font-size: 13px; color: #dc3545; text-align: center; margin: 0; }
.success-msg { font-size: 13px; color: #155724; text-align: center; margin: 0; }

.save-btn {
  width: 100%; padding: 14px; border: none; border-radius: 12px;
  font-size: 15px; font-weight: 600; color: #fff; background: #113768;
  cursor: pointer; transition: background 0.2s; margin-top: 8px;
}
.save-btn:hover { background: #ef9137; }
.save-btn:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
