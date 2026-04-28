<template>
  <div class="page-wrapper">
    <div class="login-card">
      <div class="card-header">
        <img
          src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
          alt="Transplify"
          class="login-logo"
        />
        <h1 class="card-title">Transplify</h1>
        <p class="card-subtitle">
          {{
            isRegister ? "Create your admin account" : "Sign in to manage trips"
          }}
        </p>
      </div>

      <!-- Tab toggle -->
      <div class="tab-row">
        <button
          class="tab-btn"
          :class="{ active: !isRegister }"
          @click="switchTab(false)"
          type="button"
        >
          Sign In
        </button>
        <button
          class="tab-btn"
          :class="{ active: isRegister }"
          @click="switchTab(true)"
          type="button"
        >
          Register
        </button>
      </div>

      <!-- Login form -->
      <form v-if="!isRegister" class="login-form" @submit.prevent="handleLogin">
        <div class="float-field">
          <input
            v-model="loginEmail"
            type="email"
            id="login-email"
            placeholder=" "
            class="float-input"
            autocomplete="email"
          />
          <label for="login-email" class="float-label">Email address</label>
        </div>

        <div class="float-field password-group">
          <input
            v-model="loginPassword"
            :type="showLoginPassword ? 'text' : 'password'"
            id="login-password"
            placeholder=" "
            class="float-input"
            autocomplete="current-password"
          />
          <label for="login-password" class="float-label">Password</label>
          <button
            type="button"
            class="toggle-password"
            @click="showLoginPassword = !showLoginPassword"
          >
            <svg
              v-if="showLoginPassword"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none">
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

        <p v-if="loginError" class="error-msg">{{ loginError }}</p>

        <button type="submit" class="submit-btn" :disabled="isLoading">
          {{ isLoading ? "Signing in..." : "Sign In" }}
        </button>

        <NuxtLink to="/event/book" class="book-seat-btn">
          <!--
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10zM6 10h8v2H6zm0 4h5v2H6z"
              fill="currentColor"
            />
          </svg>
          -->
          Book a Seat
        </NuxtLink>
      </form>

      <!-- Register form -->
      <form v-else class="login-form" @submit.prevent="handleRegister">
        <div class="float-field">
          <input
            v-model="regName"
            type="text"
            id="reg-name"
            placeholder=" "
            class="float-input"
            autocomplete="name"
          />
          <label for="reg-name" class="float-label">Full name</label>
        </div>

        <div class="float-field">
          <input
            v-model="regEmail"
            type="email"
            id="reg-email"
            placeholder=" "
            class="float-input"
            autocomplete="email"
          />
          <label for="reg-email" class="float-label">Email address</label>
        </div>

        <div class="float-field password-group">
          <input
            v-model="regPassword"
            :type="showRegPassword ? 'text' : 'password'"
            id="reg-password"
            placeholder=" "
            class="float-input"
            autocomplete="new-password"
          />
          <label for="reg-password" class="float-label"
            >Password (min 6 chars)</label
          >
          <button
            type="button"
            class="toggle-password"
            @click="showRegPassword = !showRegPassword"
          >
            <svg
              v-if="showRegPassword"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none">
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

        <p v-if="regError" class="error-msg">{{ regError }}</p>
        <p v-if="regSuccess" class="success-msg">{{ regSuccess }}</p>

        <button type="submit" class="submit-btn" :disabled="isLoading">
          {{ isLoading ? "Creating account..." : "Create Account" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const isRegister = ref(false);

// Login state
const loginEmail = ref("");
const loginPassword = ref("");
const showLoginPassword = ref(false);
const loginError = ref("");

// Register state
const regName = ref("");
const regEmail = ref("");
const regPassword = ref("");
const showRegPassword = ref(false);
const regError = ref("");
const regSuccess = ref("");

const isLoading = ref(false);

const switchTab = (toRegister: boolean) => {
  isRegister.value = toRegister;
  loginError.value = "";
  regError.value = "";
  regSuccess.value = "";
};

const handleLogin = async () => {
  loginError.value = "";
  if (!loginEmail.value || !loginPassword.value) {
    loginError.value = "Please fill in all fields.";
    return;
  }
  isLoading.value = true;
  try {
    const data = await $fetch("/api/event/admin/login", {
      method: "POST",
      body: { email: loginEmail.value, password: loginPassword.value },
    });
    if (import.meta.client) {
      localStorage.setItem("event_admin", JSON.stringify(data));
    }
    navigateTo("/event/admin/session");
  } catch (err: any) {
    loginError.value =
      err?.data?.statusMessage || err?.message || "Invalid email or password.";
  } finally {
    isLoading.value = false;
  }
};

const handleRegister = async () => {
  regError.value = "";
  regSuccess.value = "";
  if (!regName.value.trim() || !regEmail.value || !regPassword.value) {
    regError.value = "Please fill in all fields.";
    return;
  }
  if (regPassword.value.length < 6) {
    regError.value = "Password must be at least 6 characters.";
    return;
  }
  isLoading.value = true;
  try {
    const data = await $fetch("/api/event/admin/register", {
      method: "POST",
      body: {
        name: regName.value.trim(),
        email: regEmail.value,
        password: regPassword.value,
      },
    });
    if (import.meta.client) {
      localStorage.setItem("event_admin", JSON.stringify(data));
    }
    navigateTo("/event/admin/dashboard");
  } catch (err: any) {
    regError.value =
      err?.data?.statusMessage ||
      err?.message ||
      "Registration failed. Please try again.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) navigateTo("/event/admin/dashboard");
  } catch {}
});
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #fdf9f3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  font-family: "Lato", sans-serif;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(17, 55, 104, 0.1);
  padding: 40px 32px;
}

.card-header {
  text-align: center;
  margin-bottom: 24px;
}

.login-logo {
  width: 56px;
  height: 56px;
  object-fit: contain;
  display: block;
  margin: 0 auto 12px;
}

.card-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 6px;
}

.card-subtitle {
  font-size: 14px;
  color: #888;
  margin: 0;
}

/* Tab toggle */
.tab-row {
  display: flex;
  border: 1.5px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 24px;
}

.tab-btn {
  flex: 1;
  padding: 10px;
  background: none;
  border: none;
  font-family: "Lexend", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #999;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.tab-btn.active {
  background: #113768;
  color: #fff;
}

/* Form */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.float-field {
  position: relative;
  margin-bottom: 16px;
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
  font-family: "Lato", sans-serif;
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
  font-family: "Lato", sans-serif;
}

.float-input:focus ~ .float-label {
  color: #113768;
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

.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 14px;
  text-align: center;
  padding: 10px 14px;
  background: #fff5f5;
  border-radius: 8px;
  border: 1px solid #fcc;
}

.success-msg {
  font-size: 13px;
  color: #155724;
  margin: 0 0 14px;
  text-align: center;
  padding: 10px 14px;
  background: #d4edda;
  border-radius: 8px;
  border: 1px solid #c3e6cb;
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
  font-family: "Lexend", sans-serif;
  margin-top: 4px;
}

.submit-btn:hover:not(:disabled) {
  background: #ef9137;
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.book-seat-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  padding: 13px;
  margin-top: 10px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  background: transparent;
  color: #555;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  text-decoration: none;
  box-sizing: border-box;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.book-seat-btn:hover {
  border-color: #113768;
  color: #113768;
}
</style>
