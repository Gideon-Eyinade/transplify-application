<template>
  <div class="page-wrapper">
    <div class="login-card">
      <!-- Back Button -->
      <button class="back-btn" @click="navigateTo('/')">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <div class="logo-wrapper">
        <NuxtLink to="/">
          <img src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg" alt="Transplify" class="logo" />
        </NuxtLink>
      </div>

      <div class="driver-badge">Driver Portal</div>
      <p class="tagline">Sign in to manage your trips and earn with Transplify</p>

      <!-- Registration Success View -->
      <div v-if="registrationSuccess" class="form-section verify-section">
        <div class="verify-icon">📧</div>
        <h3 class="form-title">Verify your email</h3>
        <p class="form-subtitle">
          We sent a verification link to <strong>{{ registrationEmail }}</strong>.<br />
          Click the link in the email to activate your driver account and sign in.
        </p>
        <p class="switch-text" style="margin-top: 24px">
          Already verified? <button class="link-btn" @click="registrationSuccess = false; isRegister = false; errorMsg = ''">Sign In</button>
        </p>
      </div>

      <!-- Register Form -->
      <div v-else-if="isRegister" class="form-section">
        <h3 class="form-title">Create Driver Account</h3>

        <div class="input-group">
          <input v-model="form.fullName" type="text" placeholder="Full name" class="form-input" />
        </div>
        <div class="input-group">
          <input v-model="form.email" type="email" placeholder="Email address" class="form-input" />
        </div>
        <div class="input-group">
          <input v-model="form.phone" type="tel" placeholder="Phone number" class="form-input" />
        </div>
        <div class="input-group">
          <div class="password-wrapper">
            <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="Password (min 6 chars)" class="form-input" />
            <button type="button" class="toggle-password" @click="showPassword = !showPassword">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>
        </div>

        <div class="input-group">
          <label class="field-label">Service Types</label>
          <div class="checkbox-group">
            <label class="checkbox-item" v-for="type in vehicleTypes" :key="type">
              <input type="checkbox" :value="type" v-model="form.serviceTypes" />
              <span>{{ type }}</span>
            </label>
          </div>
        </div>

        <div class="input-group">
          <input v-model="form.vehiclePlate" type="text" placeholder="Vehicle plate number (optional)" class="form-input" />
        </div>
        <div class="input-group">
          <input v-model="form.vehicleDescription" type="text" placeholder="Vehicle description (e.g. White Toyota Coaster)" class="form-input" />
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

        <button class="submit-btn" @click="handleRegister" :disabled="isLoading">
          {{ isLoading ? 'Creating account...' : 'Register as Driver' }}
        </button>

        <p class="switch-text">
          Already registered? <button class="link-btn" @click="isRegister = false; errorMsg = ''">Sign In</button>
        </p>
      </div>

      <!-- Login Form -->
      <div v-else-if="!isRegister && !registrationSuccess" class="form-section">
        <h3 class="form-title">Driver Sign In</h3>

        <div class="input-group">
          <input v-model="form.email" type="email" placeholder="Email address" class="form-input" />
        </div>
        <div class="input-group">
          <div class="password-wrapper">
            <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="Password" class="form-input" />
            <button type="button" class="toggle-password" @click="showPassword = !showPassword">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

        <button class="submit-btn" @click="handleLogin" :disabled="isLoading">
          {{ isLoading ? 'Signing in...' : 'Sign In' }}
        </button>

        <p class="switch-text">
          New driver? <button class="link-btn" @click="isRegister = true; errorMsg = ''">Register here</button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const supabase = useSupabaseClient()

const isLoading = ref(false)
const isRegister = ref(false)
const showPassword = ref(false)
const errorMsg = ref('')
const registrationEmail = ref('')
const registrationSuccess = ref(false)

const vehicleTypes = ['Coaster Bus', 'Hiace Bus', 'Danfo Bus']

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  serviceTypes: [],
  vehiclePlate: '',
  vehicleDescription: '',
})

// Check if already logged in as driver
onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.user) {
    try {
      await $fetch('/api/driver/profile', { params: { user_id: session.user.id } })
      navigateTo('/driver')
    } catch {
      // Not a driver, stay on login
    }
  }
})

const handleLogin = async () => {
  errorMsg.value = ''
  if (!form.email || !form.password) {
    errorMsg.value = 'Please fill in all fields'
    return
  }

  isLoading.value = true
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    })
    if (error) throw error

    // Verify this user is a driver
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user) {
      try {
        await $fetch('/api/driver/profile', { params: { user_id: session.user.id } })
        navigateTo('/driver')
      } catch {
        await supabase.auth.signOut()
        errorMsg.value = 'This account is not registered as a driver.'
      }
    }
  } catch (error) {
    errorMsg.value = error.message || 'Invalid email or password'
  } finally {
    isLoading.value = false
  }
}

const handleRegister = async () => {
  errorMsg.value = ''
  if (!form.fullName || !form.email || !form.password) {
    errorMsg.value = 'Please fill in all required fields'
    return
  }
  if (form.password.length < 6) {
    errorMsg.value = 'Password must be at least 6 characters'
    return
  }
  if (form.serviceTypes.length === 0) {
    errorMsg.value = 'Select at least one service type'
    return
  }

  isLoading.value = true
  try {
    await $fetch('/api/driver/register', {
      method: 'POST',
      body: {
        email: form.email,
        password: form.password,
        full_name: form.fullName,
        phone: form.phone,
        service_types: form.serviceTypes,
        vehicle_plate: form.vehiclePlate,
        vehicle_description: form.vehicleDescription,
      },
    })

    // Show email verification prompt
    registrationEmail.value = form.email
    registrationSuccess.value = true
  } catch (error) {
    errorMsg.value = error.data?.statusMessage || error.message || 'Registration failed'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #0f1b2d;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}

.login-card {
  width: 100%;
  max-width: 440px;
  text-align: center;
  padding: 48px 32px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  position: relative;
}

.back-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f5f5f5;
  color: #113768;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}

.back-btn:hover {
  background: #e8e8e8;
}

.logo-wrapper { margin-bottom: 16px; }
.logo { width: 56px; height: 56px; }

.driver-badge {
  display: inline-block;
  background: #113768;
  color: #fff;
  padding: 6px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 12px;
}

.tagline {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 28px;
}

.form-section { text-align: left; }

.form-title {
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 20px;
  text-align: center;
}

.input-group { margin-bottom: 14px; }

.field-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 13px 16px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  background: #fff;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input:focus { border-color: #113768; }

.password-wrapper { position: relative; }
.password-wrapper .form-input { padding-right: 60px; }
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

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  background: #f5f5f5;
  padding: 8px 14px;
  border-radius: 8px;
  transition: background 0.2s;
}

.checkbox-item:has(input:checked) {
  background: #eef4ff;
  color: #113768;
  font-weight: 600;
}

.checkbox-item input[type="checkbox"] {
  accent-color: #113768;
}

.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 12px;
  text-align: center;
}

.submit-btn {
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
  margin-bottom: 16px;
}

.submit-btn:hover { background: #ef9137; }
.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.switch-text {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin: 0;
}

.link-btn {
  background: none;
  border: none;
  color: #113768;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 0;
}

.link-btn:hover { text-decoration: underline; }

.verify-section { text-align: center; }
.verify-icon { font-size: 48px; margin-bottom: 16px; }
.form-subtitle { font-size: 14px; color: #666; line-height: 1.6; margin: 0 0 16px; text-align: center; }

@media (max-width: 480px) {
  .login-card { padding: 32px 20px; }
}
</style>
