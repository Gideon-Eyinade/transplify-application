<template>
  <div class="page-wrapper">
    <div class="login-card">
      <!-- Back Button -->
      <button class="back-btn" @click="navigateTo('/')">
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
      </button>

      <!-- Logo -->
      <div class="logo-wrapper">
        <NuxtLink to="/">
          <img
            src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
            alt="Transplify"
            class="logo"
          />
        </NuxtLink>
      </div>

      <p class="tagline">
        Connecting you to reliable, vetted and affordable transportation and
        logistics
      </p>

      <!-- OTP Verification View -->
      <div v-if="step === 'otp'" class="form-section">
        <h3 class="form-title">Verify your email</h3>
        <p class="form-subtitle">
          We sent a 6-digit code to <strong>{{ email }}</strong>
        </p>

        <div class="input-group">
          <input
            v-model="otpCode"
            type="text"
            inputmode="numeric"
            maxlength="6"
            placeholder="Enter 6-digit code"
            class="form-input otp-input"
          />
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

        <button
          class="submit-btn"
          @click="verifyOtp"
          :disabled="isLoading || otpCode.length < 6"
        >
          {{ isLoading ? "Verifying..." : "Verify" }}
        </button>

        <p class="switch-text">
          Didn't get the code?
          <button class="link-btn" @click="resendOtp" :disabled="isLoading">
            Resend
          </button>
        </p>
        <p class="switch-text">
          <button
            class="link-btn"
            @click="
              step = 'form';
              errorMsg = '';
            "
          >
            Back
          </button>
        </p>
      </div>

      <!-- Email/Password Form -->
      <div v-else class="form-section">
        <h3 class="form-title">
          {{ isSignUp ? "Create Account" : "Welcome Back" }}
        </h3>

        <div v-if="isSignUp" class="input-group">
          <input
            v-model="fullName"
            type="text"
            placeholder="Full name"
            class="form-input"
          />
        </div>

        <div class="input-group">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            class="form-input"
          />
        </div>

        <div class="input-group">
          <div class="password-wrapper">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              class="form-input"
            />
            <button
              type="button"
              class="toggle-password"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? "Hide" : "Show" }}
            </button>
          </div>
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>

        <button class="submit-btn" @click="handleSubmit" :disabled="isLoading">
          {{ isLoading ? "Please wait..." : isSignUp ? "Sign Up" : "Log In" }}
        </button>

        <!-- Divider -->
        <div class="divider">
          <span>or</span>
        </div>

        <!-- Google Button
        <button class="auth-btn google-btn" @click="signInWithGoogle" :disabled="isLoading">
          <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span>Continue with Google</span>
        </button> -->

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
const supabase = useSupabaseClient();

const isLoading = ref(false);
const isSignUp = ref(false);
const step = ref("form");
const email = ref("");
const password = ref("");
const fullName = ref("");
const otpCode = ref("");
const errorMsg = ref("");
const successMsg = ref("");
const showPassword = ref(false);

// If already logged in, redirect
onMounted(async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (session?.user) {
    navigateTo("/charter");
  }
});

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
          },
        },
      });
      if (error) throw error;
      step.value = "otp";
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      });
      if (error) throw error;
      navigateTo("/charter");
    }
  } catch (error) {
    errorMsg.value = error.message || "Something went wrong. Please try again.";
  } finally {
    isLoading.value = false;
  }
};

const verifyOtp = async () => {
  errorMsg.value = "";
  isLoading.value = true;

  try {
    const { error } = await supabase.auth.verifyOtp({
      email: email.value,
      token: otpCode.value,
      type: "signup",
    });
    if (error) throw error;
    navigateTo("/charter");
  } catch (error) {
    errorMsg.value = error.message || "Invalid code. Please try again.";
  } finally {
    isLoading.value = false;
  }
};

const resendOtp = async () => {
  errorMsg.value = "";
  isLoading.value = true;

  try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.value,
    });
    if (error) throw error;
    successMsg.value = "A new code has been sent to your email.";
  } catch (error) {
    errorMsg.value = error.message || "Failed to resend code.";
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
        redirectTo: `${window.location.origin}/charter`,
      },
    });
    if (error) throw error;
  } catch (error) {
    console.error("Google sign-in error:", error);
    errorMsg.value = "Failed to sign in with Google. Please try again.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #fdf9f3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  text-align: center;
  padding: 48px 32px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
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
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 22px;
  text-align: center;
  font-family: "Lexend", sans-serif;
}

.form-subtitle {
  font-size: 14px;
  color: #666;
  margin: -12px 0 20px;
  text-align: center;
  line-height: 1.5;
}

.input-group {
  margin-bottom: 14px;
}

.form-input {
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
  font-family: "Lato", sans-serif;
}

.form-input:focus {
  border-color: #113768;
}

.password-wrapper {
  position: relative;
}

.password-wrapper .form-input {
  padding-right: 60px;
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
  font-family: "Lato", sans-serif;
}

.submit-btn:hover {
  background: #ef9137;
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
  font-family: "Lato", sans-serif;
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

@media (max-width: 480px) {
  .login-card {
    padding: 32px 20px;
    box-shadow: none;
    background: transparent;
  }
}
</style>
