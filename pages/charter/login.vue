<template>
  <div class="page-wrapper">
    <div class="login-card">
      <!-- Logo -->
      <div class="logo-wrapper">
        <img
          src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
          alt="Transplify"
          class="logo"
        />
      </div>

      <!-- Tagline -->
      <p class="tagline">
        Connecting you to reliable, vetted and affordable transportation and
        logistics
      </p>

      <!-- Email Verification Sent View -->
      <div v-if="step === 'check-email'" class="form-section verify-section">
        <div class="verify-icon">📧</div>
        <h3 class="form-title">Check your email</h3>
        <p class="form-subtitle">
          We sent a verification link to <strong>{{ email }}</strong
          >.<br />
          Click the link in the email to activate your account.
        </p>
        <p class="verify-note">Didn't receive it? Check your spam folder or</p>
        <button
          class="link-btn"
          @click="resendVerification"
          :disabled="isLoading"
        >
          {{ isLoading ? "Sending..." : "resend the email" }}
        </button>
        <p v-if="successMsg" class="success-msg" style="margin-top: 12px">
          {{ successMsg }}
        </p>
        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        <p class="switch-text" style="margin-top: 20px">
          <button
            class="link-btn"
            @click="
              step = 'form';
              errorMsg = '';
              successMsg = '';
            "
          >
            Back to sign in
          </button>
        </p>
      </div>

      <!-- Email/Password Form -->
      <div v-else class="form-section">
        <h3 class="form-title">
          {{ isSignUp ? "Create Account" : "Welcome Back" }}
        </h3>

        <div v-if="isSignUp" class="float-field">
          <input
            v-model="fullName"
            type="text"
            id="fullName"
            placeholder=" "
            class="float-input"
          />
          <label for="fullName" class="float-label">Full name</label>
        </div>

        <div v-if="isSignUp" class="float-field">
          <input
            v-model="phoneNumber"
            type="tel"
            id="phoneNumber"
            placeholder=" "
            class="float-input"
          />
          <label for="phoneNumber" class="float-label">Phone number</label>
        </div>

        <div class="float-field">
          <input
            v-model="email"
            type="email"
            id="email"
            placeholder=" "
            class="float-input"
          />
          <label for="email" class="float-label">Email address</label>
        </div>

        <div class="float-field password-group">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            id="password"
            placeholder=" "
            class="float-input"
          />
          <label for="password" class="float-label">Password</label>
          <button
            type="button"
            class="toggle-password"
            @click="showPassword = !showPassword"
          >
            <svg
              v-if="showPassword"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              v-else
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle cx="12" cy="12" r="3" stroke="#999" stroke-width="2" />
            </svg>
          </button>
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>

        <button class="submit-btn" @click="handleSubmit" :disabled="isLoading">
          {{ isLoading ? "Please wait..." : isSignUp ? "Sign Up" : "Log In" }}
        </button>

        <!-- Toggle Sign Up / Log In -->
        <p class="switch-text">
          {{ isSignUp ? "Already have an account?" : "Don't have an account?" }}
          <button class="link-btn" @click="toggleMode">
            {{ isSignUp ? "Log In" : "Sign Up" }}
          </button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

const supabase = useSupabaseClient();
const user = useSupabaseUser();

const isLoading = ref(false);
const isSignUp = ref(false);
const step = ref("form"); // 'form' | 'check-email'
const email = ref("");
const password = ref("");
const fullName = ref("");
const phoneNumber = ref("");
const showPassword = ref(false);
const errorMsg = ref("");
const successMsg = ref("");

const toggleMode = () => {
  isSignUp.value = !isSignUp.value;
  errorMsg.value = "";
  successMsg.value = "";
};

const handleSubmit = async () => {
  errorMsg.value = "";
  successMsg.value = "";

  if (!email.value || !password.value) {
    errorMsg.value = "Please fill in all fields";
    return;
  }

  if (isSignUp.value && !fullName.value) {
    errorMsg.value = "Please enter your full name";
    return;
  }

  if (isSignUp.value && !phoneNumber.value) {
    errorMsg.value = "Please enter your phone number";
    return;
  }

  if (password.value.length < 6) {
    errorMsg.value = "Password must be at least 6 characters";
    return;
  }

  isLoading.value = true;

  try {
    if (isSignUp.value) {
      const { error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
          data: {
            full_name: fullName.value,
            phone_number: phoneNumber.value,
          },
          emailRedirectTo: `${window.location.origin}`,
        },
      });
      if (error) throw error;
      step.value = "check-email";
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      });
      if (error) throw error;
      navigateTo("");
    }
  } catch (error) {
    errorMsg.value = error.message || "Something went wrong. Please try again.";
  } finally {
    isLoading.value = false;
  }
};

const resendVerification = async () => {
  errorMsg.value = "";
  successMsg.value = "";
  isLoading.value = true;

  try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.value,
    });
    if (error) throw error;
    successMsg.value = "Verification email resent. Please check your inbox.";
  } catch (error) {
    errorMsg.value = error.message || "Failed to resend email.";
  } finally {
    isLoading.value = false;
  }
};

const signInWithGoogle = async () => {
  isLoading.value = true;
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
    if (error) throw error;
  } catch (error) {
    console.error("Google sign-in error:", error);
    alert("Failed to sign in with Google. Please try again.");
  } finally {
    isLoading.value = false;
  }
};

// Submit any pending booking saved before login
const submitPendingBooking = async (userId) => {
  const pending = localStorage.getItem("pendingBooking");
  if (!pending) return;
  try {
    const bookingBody = JSON.parse(pending);
    await $fetch("/api/bookings", {
      method: "POST",
      body: { ...bookingBody, user_id: userId },
    });
    localStorage.removeItem("pendingBooking");
  } catch (error) {
    console.error("Error submitting pending booking:", error);
  }
};

// If already logged in, redirect to bookings
watch(
  user,
  async (val) => {
    if (val) {
      await submitPendingBooking(val.id);
      navigateTo("/");
    }
  },
  { immediate: true },
);
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}

.login-card {
  width: 100%;
  max-width: 380px;
  text-align: center;
  padding: 40px 24px;
}

.logo-wrapper {
  margin-bottom: 20px;
}

.logo {
  width: 64px;
  height: 64px;
}

.tagline {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 30px;
  font-style: italic;
}

.form-section {
  text-align: left;
}

.form-title {
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 20px;
  text-align: center;
}

.form-subtitle {
  font-size: 14px;
  color: #666;
  margin: -10px 0 20px;
  text-align: center;
  line-height: 1.5;
}

/* Floating label fields */
.float-field {
  position: relative;
  margin-bottom: 14px;
}

.float-input {
  width: 100%;
  padding: 26px 16px 8px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  background: #fff;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.float-input:focus {
  border-color: #113768;
}

.float-label {
  position: absolute;
  left: 16px;
  top: 9px;
  font-size: 11px;
  color: #aaa;
  font-weight: 600;
  pointer-events: none;
  transition: color 0.18s ease;
}

.float-input:focus ~ .float-label {
  color: #113768;
}

.password-group {
  position: relative;
}

.password-group .float-input {
  padding-right: 46px;
}

.toggle-password {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-password:hover svg path,
.toggle-password:hover svg circle {
  stroke: #113768;
}

.otp-input {
  text-align: center;
  font-size: 22px;
  letter-spacing: 8px;
  font-weight: 600;
}

.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 12px;
  text-align: center;
}

.success-msg {
  font-size: 13px;
  color: #155724;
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

.submit-btn:hover {
  background: #0d2a50;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e0e0e0;
}

.divider span {
  font-size: 13px;
  color: #999;
}

.auth-btn {
  width: 100%;
  padding: 14px 20px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: all 0.2s;
  border: 1.5px solid #ddd;
  background: #fff;
  color: #333;
  margin-bottom: 20px;
}

.auth-btn:hover {
  border-color: #113768;
  background: #f8f9fa;
}

.auth-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.switch-text {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin: 0 0 8px;
}

.link-btn {
  background: none;
  border: none;
  color: #113768;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 0;
  text-decoration: none;
}

.link-btn:hover {
  text-decoration: underline;
}

.link-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.verify-section {
  text-align: center;
}

.verify-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.verify-note {
  font-size: 14px;
  color: #666;
  margin: 8px 0 4px;
  display: inline;
}
</style>
