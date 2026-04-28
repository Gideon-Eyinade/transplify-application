<template>
  <div class="confirm-page">
    <div class="confirm-card">
      <!-- Success Icon -->
      <div class="success-icon-wrap">
        <div class="success-circle">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#1a8c40" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>

      <h1 class="confirm-title">Subscription Activated!</h1>
      <p class="confirm-sub">Your weekly seat subscription is now active</p>

      <div class="details-card">
        <div class="detail-row">
          <span class="detail-label">Weekly Cost</span>
          <span class="detail-value">{{ formatAmount(Number(route.query.weekly_amount) || 0) }}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Next Billing Date</span>
          <span class="detail-value">{{ formatDate(route.query.next_billing_date as string) }}</span>
        </div>
        <div class="detail-row detail-row--deducted">
          <span class="detail-label">Week 1 Deducted</span>
          <span class="detail-value detail-value--deducted">–{{ formatAmount(Number(route.query.weekly_amount) || 0) }} from wallet ✓</span>
        </div>
      </div>

      <div class="reminder-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="#b07c00" />
        </svg>
        <p><strong>Keep your wallet funded!</strong> Your subscription will be billed on <strong>{{ formatDate(route.query.next_billing_date as string) }}</strong>. Make sure you have at least {{ formatAmount(Number(route.query.weekly_amount) || 0) }} in your wallet to avoid a missed booking.</p>
      </div>

      <div class="confirm-actions">
        <NuxtLink to="/event/book/wallet/fund" class="fund-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
          </svg>
          Top Up Wallet
        </NuxtLink>
        <NuxtLink to="/event/book/dashboard" class="dash-btn">Go to Dashboard →</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const route = useRoute();

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");
const formatDate = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
};
</script>

<style scoped>
.confirm-page {
  max-width: 480px;
  margin: 0 auto;
  padding: 48px 24px;
  font-family: "Lato", sans-serif;
}

.confirm-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(17, 55, 104, 0.1);
  padding: 40px 32px;
  text-align: center;
}

.success-icon-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.success-circle {
  width: 80px;
  height: 80px;
  background: #e8f8ee;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirm-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}

.confirm-sub {
  font-size: 14px;
  color: #888;
  margin: 0 0 28px;
}

.details-card {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 20px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.detail-label {
  font-size: 13px;
  color: #888;
}

.detail-value {
  font-size: 14px;
  font-weight: 700;
  color: #113768;
}

.capitalize { text-transform: capitalize; }

.detail-row--deducted {
  border-top: 1px dashed #e0e0e0;
  padding-top: 10px;
  margin-top: 2px;
}

.detail-value--deducted {
  color: #cc2222 !important;
  font-size: 13px;
}

.reminder-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #fff8e6;
  border-radius: 10px;
  padding: 14px 16px;
  text-align: left;
  margin-bottom: 28px;
}

.reminder-box p {
  font-size: 13px;
  color: #7a5500;
  margin: 0;
  line-height: 1.5;
}

.confirm-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fund-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 13px;
  background: #113768;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;
}

.fund-btn:hover { background: #ef9137; }

.dash-btn {
  padding: 13px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  color: #555;
  transition: all 0.2s;
  display: block;
}

.dash-btn:hover {
  border-color: #113768;
  color: #113768;
}
</style>
