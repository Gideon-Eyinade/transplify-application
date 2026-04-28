<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <img
          src="~/assets/logos/Transplify-logo.png"
          alt="Transplify"
          class="auth-logo"
        />
        <h1 class="auth-title">Create Account</h1>
        <p class="auth-sub">Join to access trips, wallet & subscriptions</p>
      </div>

      <!-- Check-email step -->
      <div v-if="step === 'check-email'" class="check-email-block">
        <div class="check-email-icon">📧</div>
        <h2 class="check-email-title">Check your email</h2>
        <div v-if="emailDeliveryFailed" class="delivery-warn">
          We couldn't deliver the verification email to
          <strong>{{ form.email }}</strong
          >. Please use the button below to try again, or check that your email
          address is correct.
        </div>
        <p v-else class="check-email-body">
          We sent a verification link to <strong>{{ form.email }}</strong
          >.<br />
          Click the link to activate your account.
        </p>
        <p class="check-email-hint">
          Didn't receive it? Check your spam folder or
        </p>
        <button
          class="resend-link"
          @click="resendVerification"
          :disabled="isResending"
        >
          {{ isResending ? "Sending…" : "resend the email" }}
        </button>
        <p
          v-if="resendMsg"
          class="resend-feedback"
          :class="{ 'rf-error': resendIsError }"
        >
          {{ resendMsg }}
        </p>
        <NuxtLink
          to="/event/book/login"
          class="auth-link"
          style="display: block; margin-top: 20px; font-size: 13px"
        >
          Back to Sign In
        </NuxtLink>
      </div>

      <template v-else>
        <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label class="form-label"
              >Full Name <span class="req">*</span></label
            >
            <input
              v-model="form.name"
              type="text"
              class="form-input"
              placeholder="Your full name"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label"
              >Phone Number <span class="req">*</span></label
            >
            <input
              v-model="form.phone"
              type="tel"
              class="form-input"
              placeholder="08012345678"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label"
              >Email Address <span class="req">*</span></label
            >
            <input
              v-model="form.email"
              type="email"
              class="form-input"
              placeholder="your@email.com"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label"
              >Password <span class="req">*</span></label
            >
            <div class="input-wrap">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input has-eye"
                placeholder="Min. 6 characters"
                autocomplete="new-password"
                required
              />
              <button
                type="button"
                class="eye-btn"
                @click="showPassword = !showPassword"
                tabindex="-1"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <svg
                  v-if="!showPassword"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 5C7 5 2.73 8.11 1 12.5 2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                    fill="currentColor"
                  />
                </svg>
                <svg
                  v-else
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l2.17 2.17C11.14 6.63 11.55 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label"
              >Confirm Password <span class="req">*</span></label
            >
            <div class="input-wrap">
              <input
                v-model="form.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                class="form-input has-eye"
                placeholder="Repeat your password"
                autocomplete="new-password"
                required
              />
              <button
                type="button"
                class="eye-btn"
                @click="showConfirmPassword = !showConfirmPassword"
                tabindex="-1"
                :aria-label="
                  showConfirmPassword ? 'Hide password' : 'Show password'
                "
              >
                <svg
                  v-if="!showConfirmPassword"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 5C7 5 2.73 8.11 1 12.5 2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                    fill="currentColor"
                  />
                </svg>
                <svg
                  v-else
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l2.17 2.17C11.14 6.63 11.55 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
            <p v-if="passwordMismatch" class="field-error">
              Passwords do not match
            </p>
          </div>
          <button
            type="submit"
            class="submit-btn"
            :disabled="isLoading || passwordMismatch"
          >
            <span v-if="isLoading" class="btn-spinner"></span>
            {{ isLoading ? "Creating account..." : "Create Account" }}
          </button>
        </form>

        <p class="auth-footer">
          Already have an account?
          <NuxtLink to="/event/book/login" class="auth-link">Sign in</NuxtLink>
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const { track } = useMixpanel();

const form = reactive({
  name: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
});
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const isLoading = ref(false);
const isResending = ref(false);
const errorMsg = ref("");
const resendMsg = ref("");
const resendIsError = ref(false);
const emailDeliveryFailed = ref(false);
const step = ref<"form" | "check-email">("form");

const passwordMismatch = computed(
  () =>
    form.confirmPassword.length > 0 && form.password !== form.confirmPassword,
);

const handleRegister = async () => {
  if (passwordMismatch.value) return;
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const result: any = await $fetch("/api/event/book/auth/register", {
      method: "POST",
      body: {
        name: form.name,
        phone: form.phone,
        email: form.email,
        password: form.password,
      },
    });
    emailDeliveryFailed.value =
      result?.email_verification_pending && result?.email_sent === false;
    track("Sign Up", { name: form.name, email: form.email });
    step.value = "check-email";
  } catch (err: any) {
    errorMsg.value =
      err?.data?.statusMessage ||
      err?.data?.message ||
      "Registration failed. Please try again.";
  } finally {
    isLoading.value = false;
  }
};

const resendVerification = async () => {
  resendMsg.value = "";
  resendIsError.value = false;
  isResending.value = true;
  try {
    await $fetch("/api/event/book/auth/resend-verification", {
      method: "POST",
      body: { email: form.email },
    });
    resendMsg.value = "Verification email sent! Check your inbox.";
  } catch (err: any) {
    resendMsg.value =
      err?.data?.statusMessage || "Failed to resend. Please try again.";
    resendIsError.value = true;
  } finally {
    isResending.value = false;
  }
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: #f4f6f9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  font-family: "Lato", sans-serif;
}

.auth-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(17, 55, 104, 0.1);
  padding: 40px 36px;
  width: 100%;
  max-width: 420px;
}

.auth-header {
  text-align: center;
  margin-bottom: 28px;
}

.auth-logo {
  width: 70px;
  height: auto;
  margin-bottom: 14px;
}

.auth-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 6px;
}

.auth-sub {
  font-size: 14px;
  color: #888;
  margin: 0;
}

.error-banner {
  background: #fff0f0;
  color: #cc2222;
  border: 1px solid #fcc;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 18px;
}

.auth-form {
  display: flex;
  flex-direction: column;
}

.form-group {
  margin-bottom: 14px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #444;
  margin-bottom: 6px;
}

.req {
  color: #dc3545;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
  font-family: "Lato", sans-serif;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input.has-eye {
  padding-right: 44px;
}

.form-input:focus {
  border-color: #113768;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.eye-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: #aaa;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.eye-btn:hover {
  color: #113768;
}

.field-error {
  font-size: 12px;
  color: #dc3545;
  margin: 4px 0 0;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}

.submit-btn:hover:not(:disabled) {
  background: #ef9137;
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.btn-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.auth-footer {
  text-align: center;
  font-size: 13px;
  color: #888;
  margin: 16px 0 0;
}

.auth-link {
  color: #113768;
  font-weight: 700;
  text-decoration: none;
}

.auth-link:hover {
  color: #ef9137;
}

/* Check-email state */
.check-email-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.check-email-icon {
  font-size: 48px;
  margin-bottom: 4px;
}

.check-email-title {
  font-family: "Lexend", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.check-email-body {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.check-email-hint {
  font-size: 13px;
  color: #888;
  margin: 4px 0 0;
  display: inline;
}

.resend-link {
  background: none;
  border: none;
  color: #113768;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
  text-decoration: none;
}
.resend-link:hover {
  text-decoration: underline;
}
.resend-link:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.delivery-warn {
  background: #fff8ec;
  border: 1px solid #f5c518;
  color: #7a5200;
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.5;
  text-align: left;
}

.resend-feedback {
  font-size: 12px;
  color: #28a745;
  margin: 0;
}
.rf-error {
  color: #dc3545;
}

@media screen and (max-width: 480px) {
  .auth-card {
    padding: 28px 20px;
  }
}
</style>
