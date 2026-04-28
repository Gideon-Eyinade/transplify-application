<template>
  <div class="dashboard-page">
    <!--Loading-->
    <div v-if="isLoading" class="loading-full">
      <div class="spinner"></div>
      <p>Loading your dashboard...</p>
    </div>

    <template v-else>
      <!-- Email verification banner -->
      <div
        v-if="memberData && memberData.email_verified === false"
        class="verify-banner"
      >
        <div class="verify-banner-content">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            style="flex-shrink: 0"
          >
            <path
              d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <polyline
              points="22,6 12,13 2,6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            >Please verify your email address
            <strong>{{ memberData.email }}</strong> to keep full account
            access.</span
          >
        </div>
        <button
          class="verify-banner-btn"
          @click="resendVerification"
          :disabled="isResendingVerification"
        >
          {{ isResendingVerification ? "Sending…" : "Resend email" }}
        </button>
        <p v-if="verifyResendMsg" class="verify-banner-msg">
          {{ verifyResendMsg }}
        </p>
      </div>

      <!-- Greeting -->
      <div class="greeting">
        <div>
          <!--
          <h1 class="greeting-title">
            Welcome back, {{ data?.member?.name?.split(" ")[0] }} 👋
          </h1>
          -->
          <p class="greeting-sub">Here's an overview of your account</p>
        </div>
        <NuxtLink to="/event/book" class="book-btn">
          <!--
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12l7-7 7 7"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          -->
          Book a Seat
        </NuxtLink>
      </div>

      <!-- Cards Grid -->
      <div class="cards-grid">
        <!-- Wallet Card -->
        <div class="card wallet-card">
          <div class="card-icon-wrap wallet-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                d="M16 12h5v4h-5a2 2 0 010-4z"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </div>
          <div class="card-body">
            <p class="card-label">Wallet Balance</p>
            <p class="card-value">
              {{ formatAmount(data?.wallet_balance ?? 0) }}
            </p>
          </div>
          <NuxtLink to="/event/book/wallet" class="card-action"
            >Manage Wallet →</NuxtLink
          >
        </div>

        <!-- Subscription Card -->
        <div
          class="card sub-card"
          :class="{
            'sub-active': data?.subscription?.status === 'active',
            'sub-paused': data?.subscription?.status === 'paused',
          }"
        >
          <div class="card-icon-wrap sub-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M12 6v6l4 2"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="card-body">
            <p class="card-label">
              Subscription<template
                v-if="(data?.subscriptions?.length ?? 0) > 1"
                >s</template
              >
            </p>
            <template v-if="data?.subscriptions?.length">
              <p class="card-value sub-value">
                <span class="sub-count">{{ data.subscriptions.length }}</span>
                <span class="sub-count-unit">
                  active
                  {{ data.subscriptions.length === 1 ? "plan" : "plans" }}
                </span>
              </p>
              <p class="sub-detail">
                <template v-if="data.subscriptions.length === 1">
                  {{ data.subscriptions[0].bus_name }} —
                  {{ formatAmount(data.subscriptions[0].weekly_amount) }}/week
                </template>
                <template v-else>
                  Total:
                  {{
                    formatAmount(
                      data.subscriptions.reduce(
                        (sum: number, s: any) => sum + (s.weekly_amount || 0),
                        0,
                      ),
                    )
                  }}/week
                </template>
              </p>
            </template>
            <template v-else>
              <p class="card-value" style="font-size: 16px; color: #888">
                No active subscription
              </p>
              <p
                v-if="(data?.wallet_balance ?? 0) === 0"
                class="sub-wallet-hint"
              >
                Fund your wallet to subscribe
              </p>
            </template>
          </div>
          <NuxtLink to="/event/book/subscription" class="card-action">
            {{ data?.subscriptions?.length ? "Manage →" : "Subscribe →" }}
          </NuxtLink>
        </div>
      </div>

      <!-- Recent Bookings -->
      <div class="section-card" style="margin-bottom: 20px">
        <div class="section-header">
          <h2 class="section-title">Recent Trips</h2>
          <NuxtLink to="/event/book/bookings" class="section-link"
            >View all →</NuxtLink
          >
        </div>
        <div v-if="!data?.recent_bookings?.length" class="empty-msg">
          No trips booked yet.
        </div>
        <div v-else class="booking-list">
          <div
            v-for="b in data.recent_bookings"
            :key="b.id"
            class="booking-item"
          >
            <div class="booking-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 17l2 2 4-4M4 7l2 2 4-4M14 6h7M14 12h7M14 18h7"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="booking-info">
              <p class="booking-bus">
                {{ b.bus_name }}
                <span class="booking-key">{{ b.session_key }}</span>
                <span
                  v-if="b.payment_status === 'subscribed'"
                  class="booking-sub-badge"
                  >Subscribed</span
                >
              </p>
              <p class="booking-date">
                {{ formatDate(b.week_date?.split(",")[0]) }} · Seat
                {{ b.seat_number }}
              </p>
            </div>
            <div class="booking-amount">{{ formatAmount(b.amount) }}</div>
          </div>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="section-card">
        <div class="section-header">
          <h2 class="section-title">Recent Transactions</h2>
          <NuxtLink to="/event/book/wallet/transactions" class="section-link"
            >View all →</NuxtLink
          >
        </div>
        <div v-if="data?.recent_transactions?.length === 0" class="empty-msg">
          No transactions yet.
        </div>
        <div v-else class="tx-list">
          <div
            v-for="tx in data?.recent_transactions"
            :key="tx.id"
            class="tx-item"
          >
            <div
              class="tx-icon"
              :class="tx.type === 'credit' ? 'tx-credit' : 'tx-debit'"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  v-if="tx.type === 'credit'"
                  d="M12 19V5M5 12l7-7 7 7"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  v-else
                  d="M12 5v14M5 12l7 7 7-7"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="tx-info">
              <p class="tx-desc">
                {{
                  tx.description ||
                  (tx.type === "credit" ? "Wallet credit" : "Wallet debit")
                }}
              </p>
              <p class="tx-date">{{ formatDateTime(tx.created_at) }}</p>
            </div>
            <div
              class="tx-amount"
              :class="tx.type === 'credit' ? 'amount-credit' : 'amount-debit'"
            >
              {{ tx.type === "credit" ? "+" : "-"
              }}{{ formatAmount(tx.amount) }}
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const memberData = ref<{
  id: string;
  name: string;
  email: string;
  phone: string;
  email_verified?: boolean;
} | null>(null);
const isResendingVerification = ref(false);
const verifyResendMsg = ref("");
const data = ref<any>(null);
const isLoading = ref(true);

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");
const formatDate = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
const formatDateTime = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const resendVerification = async () => {
  if (!memberData.value?.email) return;
  isResendingVerification.value = true;
  verifyResendMsg.value = "";
  try {
    await $fetch("/api/event/book/auth/resend-verification", {
      method: "POST",
      body: { email: memberData.value.email },
    });
    verifyResendMsg.value = "Verification email sent! Check your inbox.";
  } catch {
    verifyResendMsg.value = "Failed to send. Please try again.";
  } finally {
    isResendingVerification.value = false;
  }
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (!stored) {
      navigateTo("/event/book/login");
      return;
    }
    memberData.value = JSON.parse(stored);
    data.value = await $fetch(
      `/api/event/book/member/dashboard?memberId=${memberData.value!.id}`,
    );
  } catch {
    // middleware handles redirect
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.dashboard-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.verify-banner {
  background: #fffbe6;
  border: 1.5px solid #f0c040;
  border-radius: 10px;
  padding: 14px 18px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.verify-banner-content {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: #7a5c00;
  line-height: 1.5;
}
.verify-banner-btn {
  align-self: flex-start;
  padding: 8px 16px;
  background: #f0c040;
  color: #5a4000;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}
.verify-banner-btn:hover:not(:disabled) {
  background: #e0aa20;
}
.verify-banner-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.verify-banner-msg {
  font-size: 12px;
  color: #7a5c00;
  margin: 0;
}

.loading-full {
  text-align: center;
  padding: 80px 20px;
  color: #888;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 12px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.greeting {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.greeting-title {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}

.greeting-sub {
  font-size: 14px;
  color: #888;
  margin: 0;
}

.book-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: #113768;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;
  white-space: nowrap;
}

.book-btn:hover {
  background: #ef9137;
}

.cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card-icon-wrap {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wallet-icon {
  background: #e8f0fb;
  color: #113768;
}

.sub-icon {
  background: #fdf2e3;
  color: #ef9137;
}

.card-body {
  flex: 1;
}

.card-label {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 4px;
}

.card-value {
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.sub-value {
  font-size: 16px;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.sub-count {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
}

.sub-count-unit {
  font-size: 12px;
  color: #888;
  font-weight: 500;
}

.sub-status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  text-transform: capitalize;
}

.badge-active {
  background: #e8f8ee;
  color: #1a8c40;
}

.badge-paused {
  background: #fff8e6;
  color: #b07c00;
}

.badge-cancelled {
  background: #fff0f0;
  color: #cc2222;
}

.sub-detail {
  font-size: 12px;
  color: #888;
  margin: 4px 0 0;
}

.sub-wallet-hint {
  font-size: 11px;
  color: #ef9137;
  font-weight: 600;
  margin: 6px 0 0;
}

.card-action {
  font-size: 13px;
  font-weight: 700;
  color: #113768;
  text-decoration: none;
  transition: color 0.2s;
}

.card-action:hover {
  color: #ef9137;
}

.section-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
  overflow: hidden;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.section-title {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.section-link {
  font-size: 12px;
  font-weight: 700;
  color: #113768;
  text-decoration: none;
}

.section-link:hover {
  color: #ef9137;
}

.empty-msg {
  padding: 32px 20px;
  text-align: center;
  color: #bbb;
  font-size: 14px;
}

.tx-list {
  display: flex;
  flex-direction: column;
}

.tx-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid #f7f7f7;
}

.tx-item:last-child {
  border-bottom: none;
}

.tx-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tx-credit {
  background: #e8f8ee;
  color: #1a8c40;
}

.tx-debit {
  background: #fff0f0;
  color: #cc2222;
}

.tx-info {
  flex: 1;
  min-width: 0;
}

.tx-desc {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tx-date {
  font-size: 11px;
  color: #aaa;
  margin: 0;
}

.tx-amount {
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
}

.amount-credit {
  color: #1a8c40;
}
.amount-debit {
  color: #cc2222;
}

.booking-list {
  display: flex;
  flex-direction: column;
}

.booking-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid #f7f7f7;
}

.booking-item:last-child {
  border-bottom: none;
}

.booking-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #e8f0fb;
  color: #113768;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.booking-info {
  flex: 1;
  min-width: 0;
}

.booking-bus {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  margin: 0 0 2px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.booking-key {
  font-size: 11px;
  font-weight: 700;
  color: #b06000;
  background: #fdf2e3;
  padding: 2px 7px;
  border-radius: 20px;
  font-family: "Lexend", sans-serif;
  letter-spacing: 0.5px;
}

.booking-sub-badge {
  font-size: 10px;
  font-weight: 700;
  color: #1a7a4a;
  background: #e6f7ef;
  padding: 2px 7px;
  border-radius: 20px;
  font-family: "Lato", sans-serif;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}

.booking-date {
  font-size: 11px;
  color: #aaa;
  margin: 0;
}

.booking-amount {
  font-size: 13px;
  font-weight: 700;
  color: #113768;
  white-space: nowrap;
  flex-shrink: 0;
}

@media screen and (max-width: 640px) {
  .dashboard-page {
    padding: 20px 16px;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>
