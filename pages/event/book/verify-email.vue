<template>
  <div class="verify-page">
    <div class="verify-card">
      <img
        src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
        alt="Transplify"
        class="verify-logo"
      />

      <!-- Loading -->
      <div v-if="state === 'loading'" class="state-block">
        <div class="spinner"></div>
        <p class="state-text">Verifying your email…</p>
      </div>

      <!-- Success -->
      <div v-else-if="state === 'success'" class="state-block">
        <div class="icon-circle icon-success">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h2 class="state-title">Email Verified!</h2>
        <p class="state-text">
          {{ alreadyVerified ? "Your email was already verified." : `Welcome, ${memberName}! Your account is now active.` }}
        </p>
        <NuxtLink to="/event/book/login" class="cta-btn">Sign In</NuxtLink>
      </div>

      <!-- Expired -->
      <div v-else-if="state === 'expired'" class="state-block">
        <div class="icon-circle icon-warn">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 9v4M12 17h.01" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h2 class="state-title">Link Expired</h2>
        <p class="state-text">Your verification link has expired. Enter your email to receive a new one.</p>
        <div class="resend-form">
          <input v-model="resendEmail" type="email" class="resend-input" placeholder="your@email.com" />
          <button class="cta-btn" @click="resend" :disabled="isResending">
            {{ isResending ? "Sending…" : "Resend Email" }}
          </button>
          <p v-if="resendMsg" class="resend-msg" :class="{ 'msg-error': resendIsError }">{{ resendMsg }}</p>
        </div>
      </div>

      <!-- Error -->
      <div v-else-if="state === 'error'" class="state-block">
        <div class="icon-circle icon-error">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </div>
        <h2 class="state-title">Invalid Link</h2>
        <p class="state-text">{{ errorMsg }}</p>
        <div class="resend-form">
          <input v-model="resendEmail" type="email" class="resend-input" placeholder="your@email.com" />
          <button class="cta-btn" @click="resend" :disabled="isResending">
            {{ isResending ? "Sending…" : "Request New Link" }}
          </button>
          <p v-if="resendMsg" class="resend-msg" :class="{ 'msg-error': resendIsError }">{{ resendMsg }}</p>
        </div>
        <NuxtLink to="/event/book/register" class="back-link">Back to Register</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const route = useRoute();
const state = ref<"loading" | "success" | "expired" | "error">("loading");
const memberName = ref("");
const alreadyVerified = ref(false);
const errorMsg = ref("This verification link is invalid or has already been used.");
const resendEmail = ref("");
const isResending = ref(false);
const resendMsg = ref("");
const resendIsError = ref(false);

onMounted(async () => {
  const token = String(route.query.token || "").trim();
  if (!token) {
    state.value = "error";
    return;
  }
  try {
    const data: any = await $fetch(`/api/event/book/auth/verify-email?token=${token}`);
    memberName.value = data.name || "";
    alreadyVerified.value = !!data.alreadyVerified;
    state.value = "success";
    
    // Auto-redirect to login after short delay
    setTimeout(() => {
      navigateTo("/event/book/login");
    }, 2500);
  } catch (err: any) {
    const status = err?.status || err?.statusCode;
    if (status === 410) {
      state.value = "expired";
    } else {
      errorMsg.value = err?.data?.statusMessage || "This verification link is invalid or has already been used.";
      state.value = "error";
    }
  }
});

const resend = async () => {
  resendMsg.value = "";
  resendIsError.value = false;
  if (!resendEmail.value.trim()) {
    resendMsg.value = "Please enter your email address.";
    resendIsError.value = true;
    return;
  }
  isResending.value = true;
  try {
    await $fetch("/api/event/book/auth/resend-verification", {
      method: "POST",
      body: { email: resendEmail.value.trim() },
    });
    resendMsg.value = "Verification email sent! Please check your inbox.";
  } catch (err: any) {
    resendMsg.value = err?.data?.statusMessage || "Failed to send. Please try again.";
    resendIsError.value = true;
  } finally {
    isResending.value = false;
  }
};
</script>

<style scoped>
.verify-page {
  min-height: 100vh;
  background: #f4f6f9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  font-family: "Lato", sans-serif;
}

.verify-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(17, 55, 104, 0.1);
  padding: 40px 32px;
  width: 100%;
  max-width: 420px;
  text-align: center;
}

.verify-logo {
  width: 52px;
  height: 52px;
  margin-bottom: 28px;
}

.state-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.icon-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}
.icon-success { background: #28a745; }
.icon-warn    { background: #d97706; }
.icon-error   { background: #dc3545; }

.state-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.state-text {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.6;
  max-width: 320px;
}

.cta-btn {
  display: inline-block;
  margin-top: 8px;
  padding: 13px 28px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
  text-align: center;
}
.cta-btn:hover:not(:disabled) { background: #ef9137; }
.cta-btn:disabled { opacity: 0.65; cursor: not-allowed; }

.resend-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 4px;
}

.resend-input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  color: #333;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
}
.resend-input:focus { border-color: #113768; }

.resend-msg {
  font-size: 13px;
  color: #28a745;
  margin: 0;
}
.msg-error { color: #dc3545; }

.back-link {
  font-size: 13px;
  color: #888;
  text-decoration: none;
  margin-top: 4px;
}
.back-link:hover { color: #113768; text-decoration: underline; }
</style>
