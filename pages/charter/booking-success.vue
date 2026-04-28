<template>
  <div class="page-wrapper">
    <div class="success-card">
      <!-- Close Button -->
      <button class="close-btn" @click="navigateTo('/charter')">&times;</button>

      <!-- Green Checkmark -->
      <div class="checkmark-circle">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 24L21 31L34 17"
            stroke="white"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <!-- Text -->
      <h2 class="success-title">Your booking request has been sent!</h2>
      <p class="success-subtitle">
        Your booking request is under review. You will be notified once
        confirmed
      </p>

      <!-- CTA based on auth state -->
      <button
        v-if="user"
        class="progress-btn"
        @click="navigateTo('')"
      >
        See booking progress
      </button>
      <button
        v-else
        class="progress-btn progress-btn--login"
        @click="navigateTo('/charter/login')"
      >
        Log in to track your booking
      </button>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

const user = useSupabaseUser();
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

.success-card {
  width: 100%;
  max-width: 400px;
  text-align: center;
  position: relative;
  padding: 60px 24px 40px;
}

.close-btn {
  position: absolute;
  top: 0;
  right: 0;
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  padding: 0;
  transition: background 0.2s;
}

.close-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.checkmark-circle {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #22c55e;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 28px;
}

.success-title {
  font-size: 20px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 12px;
  line-height: 1.3;
}

.success-subtitle {
  font-size: 14px;
  color: #888;
  line-height: 1.5;
  margin: 0 0 36px;
}

.progress-btn {
  width: 100%;
  padding: 16px;
  background: #113768;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.progress-btn:hover {
  background: #ef9137;
}

.progress-btn--login {
  background: transparent;
  color: #113768;
  border: 2px solid #113768;
}

.progress-btn--login:hover {
  background: #113768;
  color: #fff;
}
</style>
