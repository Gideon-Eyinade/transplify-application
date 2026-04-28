<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <img
          src="~/assets/logos/Transplify-logo.png"
          alt="Transplify"
          class="auth-logo"
        />
      </div>

      <!-- Set new password (arrived via email link) -->
      <template v-if="token">
        <div class="auth-header" style="margin-bottom: 0">
          <h1 class="auth-title">Set new password</h1>
          <p class="auth-sub">Choose a strong password for your account.</p>
        </div>

        <div v-if="successMsg" class="verify-banner">{{ successMsg }}</div>
        <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

        <form v-if="!successMsg" @submit.prevent="handleResetPassword" class="auth-form">
          <div class="form-group">
            <label class="form-label">New Password</label>
            <div class="input-wrap">
              <input
                v-model="resetForm.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="At least 6 characters"
                required
                autocomplete="new-password"
              />
              <button type="button" class="eye-btn" @click="showPassword = !showPassword" tabindex="-1">
                <svg v-if="!showPassword" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5C7 5 2.73 8.11 1 12.5 2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>
                </svg>
                <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l2.17 2.17C11.14 6.63 11.55 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Confirm Password</label>
            <input
              v-model="resetForm.confirm"
              type="password"
              class="form-input"
              placeholder="Repeat new password"
              required
              autocomplete="new-password"
            />
          </div>
          <button type="submit" class="submit-btn" :disabled="isLoading">
            <span v-if="isLoading" class="btn-spinner"></span>
            {{ isLoading ? "Saving…" : "Set New Password" }}
          </button>
        </form>

        <p class="auth-footer" style="margin-top: 20px">
          <NuxtLink to="/event/book/login" class="auth-link">Back to Login</NuxtLink>
        </p>
      </template>

      <!-- Invalid / missing token -->
      <template v-else>
        <div class="auth-header" style="margin-bottom: 0">
          <h1 class="auth-title">Invalid link</h1>
          <p class="auth-sub">This password reset link is invalid or has already been used.</p>
        </div>
        <p class="auth-footer" style="margin-top: 24px">
          <NuxtLink to="/event/book/login" class="auth-link">Back to Login</NuxtLink>
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const route = useRoute();
const router = useRouter();

const token = ref(String(route.query.reset_token || "").trim());
const resetForm = reactive({ password: "", confirm: "" });
const isLoading = ref(false);
const showPassword = ref(false);
const errorMsg = ref("");
const successMsg = ref("");

const handleResetPassword = async () => {
  errorMsg.value = "";
  if (resetForm.password !== resetForm.confirm) {
    errorMsg.value = "Passwords do not match.";
    return;
  }
  if (resetForm.password.length < 6) {
    errorMsg.value = "Password must be at least 6 characters.";
    return;
  }
  isLoading.value = true;
  try {
    await $fetch("/api/event/book/auth/reset-password", {
      method: "POST",
      body: { token: token.value, password: resetForm.password },
    });
    successMsg.value = "Password reset successfully! You can now sign in with your new password.";
    router.replace({ query: {} });
    setTimeout(() => navigateTo("/event/book/login"), 2500);
  } catch (err: any) {
    const status = err?.status || err?.statusCode;
    if (status === 410) {
      errorMsg.value = "This reset link has expired. Please request a new one from the login page.";
    } else {
      errorMsg.value = err?.data?.statusMessage || "Failed to reset password. Please try again.";
    }
  } finally {
    isLoading.value = false;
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

.verify-banner {
  background: #ecfaf0;
  color: #1d6b3a;
  border: 1px solid #b7e6c5;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 14px;
  line-height: 1.5;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 24px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #444;
  margin-bottom: 6px;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input {
  width: 100%;
  padding: 13px 44px 13px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 15px;
  font-family: "Lato", sans-serif;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #113768;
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
  to { transform: rotate(360deg); }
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
</style>
