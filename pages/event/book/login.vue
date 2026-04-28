<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <img
          src="~/assets/logos/Transplify-logo.png"
          alt="Transplify"
          class="auth-logo"
        />

        <h1 class="auth-title">Welcome back</h1>
        <p class="auth-sub">
          Sign in to access trips, wallet, and subscriptions
        </p>
      </div>

      <!-- Email not verified state -->
      <div v-if="showVerifyPrompt" class="verify-prompt">
        <div class="verify-prompt-icon">📧</div>
        <p class="verify-prompt-text">
          Your email <strong>{{ form.email }}</strong> hasn't been verified yet.
          Check your inbox or request a new link.
        </p>
        <button
          class="resend-btn"
          @click="resendVerification"
          :disabled="isResending"
        >
          {{ isResending ? "Sending…" : "Resend verification email" }}
        </button>
        <p
          v-if="resendMsg"
          class="resend-feedback"
          :class="{ 'rf-error': resendIsError }"
        >
          {{ resendMsg }}
        </p>
        <button
          class="back-link-btn"
          @click="
            showVerifyPrompt = false;
            errorMsg = '';
          "
        >
          Back to Login
        </button>
      </div>

      <!-- Forgot password step -->
      <div v-else-if="showForgotPassword" class="verify-prompt">
        <div class="verify-prompt-icon">🔑</div>
        <p class="verify-prompt-text">
          Enter your email address and we'll send you a link to reset your password.
        </p>
        <form @submit.prevent="handleForgotPassword" class="auth-form" style="width:100%">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input
              v-model="forgotEmail"
              type="email"
              class="form-input"
              placeholder="your@email.com"
              required
              autocomplete="email"
            />
          </div>
          <p v-if="forgotError" class="resend-feedback rf-error">{{ forgotError }}</p>
          <p v-if="forgotSuccess" class="resend-feedback">{{ forgotSuccess }}</p>
          <button type="submit" class="resend-btn" :disabled="isForgotLoading" style="margin-top:4px">
            <span v-if="isForgotLoading" class="btn-spinner" style="border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>
            {{ isForgotLoading ? "Sending…" : "Send Reset Link" }}
          </button>
        </form>
        <button class="back-link-btn" @click="showForgotPassword = false; forgotError = ''; forgotSuccess = ''">
          Back to Login
        </button>
      </div>

      <template v-else>
        <div
          v-if="verifyBanner"
          class="verify-banner"
          :class="{ 'verify-banner-error': verifyIsError }"
        >
          {{ verifyBanner }}
        </div>

        <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input
              v-model="form.email"
              type="email"
              class="form-input"
              placeholder="your@email.com"
              required
              autocomplete="email"
            />
          </div>
          <div class="form-group">
            <label class="form-label">
              Password
              <button type="button" class="forgot-link" @click="openForgotPassword">Forgot password?</button>
            </label>
            <div class="input-wrap">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="Enter your password"
                required
                autocomplete="current-password"
              />
              <button
                type="button"
                class="eye-btn"
                @click="showPassword = !showPassword"
                tabindex="-1"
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
          <button type="submit" class="submit-btn" :disabled="isLoading">
            <span v-if="isLoading" class="btn-spinner"></span>
            {{ isLoading ? "Signing in..." : "Sign In" }}
          </button>
        </form>

        <!-- Unified: use existing Transplify (charter) session -->
        <div v-if="supabaseUser" class="unified-banner">
          <div class="unified-banner-row">
            <div class="unified-info">
              <span class="unified-label">Logged in as</span>
              <span class="unified-email">{{ supabaseUser.email }}</span>
            </div>
            <button
              class="unified-btn"
              @click="loginWithTransplifyAccount"
              :disabled="isLinking"
            >
              <span v-if="isLinking" class="btn-spinner"></span>
              {{ isLinking ? "Linking…" : "Use This Account" }}
            </button>
          </div>
          <p class="unified-hint">
            You're already signed in with your Transplify account. Use it to
            access event bookings without a separate login.
          </p>
          <p v-if="linkError" class="error-banner" style="margin-top: 8px">
            {{ linkError }}
          </p>
        </div>

        <p class="auth-footer">
          Don't have an account?
          <NuxtLink to="/event/book/register" class="auth-link"
            >Register here</NuxtLink
          >
        </p>
        <p class="auth-footer">
          <NuxtLink to="/event/book" class="auth-link secondary"
            >Book a seat without an account →</NuxtLink
          >
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const { track, identify } = useMixpanel();

// Supabase session for unified account access
const supabase = useSupabaseClient();
const supabaseUser = useSupabaseUser();

const form = reactive({ email: "", password: "" });
const isLoading = ref(false);
const isResending = ref(false);
const isLinking = ref(false);
const errorMsg = ref("");
const resendMsg = ref("");
const resendIsError = ref(false);
const linkError = ref("");
const showPassword = ref(false);
const showVerifyPrompt = ref(false);
const verifyBanner = ref("");
const verifyIsError = ref(false);

// Forgot password
const showForgotPassword = ref(false);
const forgotEmail = ref("");
const isForgotLoading = ref(false);
const forgotError = ref("");
const forgotSuccess = ref("");


const route = useRoute();
const router = useRouter();

const handleLogin = async () => {
  isLoading.value = true;
  errorMsg.value = "";
  showVerifyPrompt.value = false;
  try {
    const data: any = await $fetch("/api/event/book/auth/login", {
      method: "POST",
      body: { email: form.email, password: form.password },
    });
    localStorage.setItem("event_member", JSON.stringify(data));
    identify(data.id, {
      $name: data.name,
      $email: data.email,
      $phone: data.phone,
    });
    track("Login", { method: "email" });
    navigateTo("/event/book");
  } catch (err: any) {
    const msg = err?.data?.statusMessage || err?.data?.message || "";
    if (msg === "EMAIL_NOT_VERIFIED") {
      showVerifyPrompt.value = true;
    } else {
      errorMsg.value = msg || "Login failed. Please try again.";
    }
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

const loginWithTransplifyAccount = async () => {
  linkError.value = "";
  isLinking.value = true;
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) {
      linkError.value = "Could not retrieve session. Please refresh the page.";
      return;
    }
    const data: any = await $fetch("/api/event/book/auth/link-account", {
      method: "POST",
      body: { access_token: session.access_token },
    });
    localStorage.setItem("event_member", JSON.stringify(data));
    identify(data.id, { $name: data.name, $email: data.email });
    track("Login", { method: "transplify_account" });
    navigateTo("/event/book");
  } catch (err: any) {
    linkError.value =
      err?.data?.statusMessage || "Failed to link account. Please try again.";
  } finally {
    isLinking.value = false;
  }
};

const consumeVerifyToken = async () => {
  const token = String(route.query.verify_token || "").trim();
  if (!token) return;

  try {
    const data: any = await $fetch(
      `/api/event/book/auth/verify-email?token=${encodeURIComponent(token)}`,
    );
    verifyIsError.value = false;
    track("Email Verified");
    if (data?.alreadyVerified) {
      verifyBanner.value =
        "Your email is already verified. Please sign in below.";
    } else {
      verifyBanner.value = `Email verified! Welcome${data?.name ? `, ${data.name}` : ""}. Please sign in below.`;
    }
  } catch (err: any) {
    verifyIsError.value = true;
    const status = err?.status || err?.statusCode;
    if (status === 410) {
      verifyBanner.value =
        "Your verification link has expired. Sign in below to request a new one.";
    } else {
      verifyBanner.value =
        err?.data?.statusMessage ||
        "This verification link is invalid or has already been used.";
    }
  } finally {
    const { verify_token, ...rest } = route.query;
    router.replace({ query: rest });
  }
};

const openForgotPassword = () => {
  forgotEmail.value = form.email;
  forgotError.value = "";
  forgotSuccess.value = "";
  showForgotPassword.value = true;
};

const handleForgotPassword = async () => {
  forgotError.value = "";
  forgotSuccess.value = "";
  isForgotLoading.value = true;
  try {
    await $fetch("/api/event/book/auth/forgot-password", {
      method: "POST",
      body: { email: forgotEmail.value },
    });
    forgotSuccess.value = "If that email is registered, a reset link has been sent. Check your inbox.";
  } catch (err: any) {
    forgotError.value = err?.data?.statusMessage || "Failed to send reset email. Please try again.";
  } finally {
    isForgotLoading.value = false;
  }
};

onMounted(async () => {
  if (route.query.verify_token) {
    await consumeVerifyToken();
    return;
  }
  const stored = localStorage.getItem("event_member");
  if (stored) navigateTo("/event/book");
});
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

.verify-banner-error {
  background: #fff8ec;
  color: #7a5200;
  border-color: #f5c518;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 4px;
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

.auth-link.secondary {
  font-weight: 500;
  color: #888;
}

.auth-link.secondary:hover {
  color: #113768;
}

/* Unified account banner */
.unified-banner {
  background: #eef3fb;
  border: 1.5px solid #b8ccf0;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 18px;
}

.unified-banner-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.unified-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.unified-label {
  font-size: 11px;
  font-weight: 700;
  color: #7a9ac9;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.unified-email {
  font-size: 14px;
  font-weight: 600;
  color: #113768;
  word-break: break-all;
}

.unified-btn {
  flex-shrink: 0;
  padding: 9px 16px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.unified-btn:hover:not(:disabled) {
  background: #ef9137;
}
.unified-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.unified-hint {
  font-size: 12px;
  color: #7a9ac9;
  margin: 8px 0 0;
  line-height: 1.5;
}

/* Email verification prompt */
.verify-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 8px 0;
}

.verify-prompt-icon {
  font-size: 44px;
}

.verify-prompt-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  margin: 0;
}

.resend-btn {
  width: 100%;
  padding: 12px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 4px;
}
.resend-btn:hover:not(:disabled) {
  background: #ef9137;
}
.resend-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.resend-feedback {
  font-size: 12px;
  color: #28a745;
  margin: 0;
}
.rf-error {
  color: #dc3545;
}

.back-link-btn {
  background: none;
  border: none;
  color: #888;
  font-size: 13px;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
  font-family: "Lato", sans-serif;
}
.back-link-btn:hover {
  color: #113768;
}

.forgot-link {
  float: right;
  background: none;
  border: none;
  color: #888;
  font-size: 12px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  line-height: 1;
}
.forgot-link:hover {
  color: #113768;
}
</style>
