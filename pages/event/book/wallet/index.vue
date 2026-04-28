<template>
  <div class="wallet-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">My Wallet</h1>
        <p class="page-subtitle">Manage your balance and transactions</p>
      </div>
      <NuxtLink to="/event/book/wallet/fund" class="fund-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        </svg>
        Fund Wallet
      </NuxtLink>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading wallet...</p>
    </div>

    <template v-else>
      <!-- Stats Row -->
      <div class="stats-row">
        <div class="stat-card stat-balance">
          <p class="stat-label">Available Balance</p>
          <p class="stat-value">{{ formatAmount(walletData?.balance ?? 0) }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Total Funded</p>
          <p class="stat-value funded">{{ formatAmount(walletData?.total_funded ?? 0) }}</p>
        </div>
        <div class="stat-card">
          <p class="stat-label">Total Spent</p>
          <p class="stat-value spent">{{ formatAmount(walletData?.total_spent ?? 0) }}</p>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="section-card">
        <div class="section-header">
          <h2 class="section-title">Recent Transactions</h2>
          <NuxtLink to="/event/book/wallet/transactions" class="view-all-link">View all →</NuxtLink>
        </div>

        <div v-if="walletData?.transactions?.length === 0" class="empty-state">
          <p>No transactions yet. Fund your wallet to get started.</p>
          <NuxtLink to="/event/book/wallet/fund" class="fund-btn-small">Fund Wallet</NuxtLink>
        </div>

        <div v-else class="tx-list">
          <div v-for="tx in walletData?.transactions" :key="tx.id" class="tx-row">
            <div class="tx-icon" :class="tx.type === 'credit' ? 'tx-credit' : 'tx-debit'">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path
                  v-if="tx.type === 'credit'"
                  d="M12 19V5M5 12l7-7 7 7"
                  stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                />
                <path
                  v-else
                  d="M12 5v14M5 12l7 7 7-7"
                  stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                />
              </svg>
            </div>
            <div class="tx-info">
              <p class="tx-desc">{{ tx.description || (tx.type === 'credit' ? 'Wallet credit' : 'Wallet debit') }}</p>
              <p class="tx-meta">{{ formatDateTime(tx.created_at) }} · <span :class="`status-${tx.status}`">{{ tx.status }}</span></p>
            </div>
            <p class="tx-amount" :class="tx.type === 'credit' ? 'amount-credit' : 'amount-debit'">
              {{ tx.type === 'credit' ? '+' : '-' }}{{ formatAmount(tx.amount) }}
            </p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const walletData = ref<any>(null);
const isLoading = ref(true);

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");
const formatDateTime = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (!stored) { navigateTo("/event/book/login"); return; }
    const member = JSON.parse(stored);
    walletData.value = await $fetch(`/api/event/book/member/wallet?memberId=${member.id}`);
  } catch {
    //
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.wallet-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 14px;
  color: #888;
  margin: 0;
}

.fund-btn {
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

.fund-btn:hover {
  background: #ef9137;
}

.loading-state {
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
  to { transform: rotate(360deg); }
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 22px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 2px 8px rgba(17, 55, 104, 0.06);
}

.stat-balance {
  grid-column: span 1;
}

.stat-label {
  font-size: 11px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 6px;
}

.stat-value {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.funded { color: #1a8c40; }
.spent { color: #cc2222; }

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

.view-all-link {
  font-size: 12px;
  font-weight: 700;
  color: #113768;
  text-decoration: none;
}

.view-all-link:hover { color: #ef9137; }

.empty-state {
  text-align: center;
  padding: 48px 20px;
  color: #aaa;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.fund-btn-small {
  display: inline-block;
  padding: 9px 20px;
  background: #113768;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: background 0.2s;
}

.fund-btn-small:hover { background: #ef9137; }

.tx-list {
  display: flex;
  flex-direction: column;
}

.tx-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid #f7f7f7;
}

.tx-row:last-child { border-bottom: none; }

.tx-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tx-credit { background: #e8f8ee; color: #1a8c40; }
.tx-debit { background: #fff0f0; color: #cc2222; }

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

.tx-meta {
  font-size: 11px;
  color: #aaa;
  margin: 0;
}

.status-success { color: #1a8c40; }
.status-failed { color: #cc2222; }
.status-pending { color: #b07c00; }

.tx-amount {
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
  margin: 0;
}

.amount-credit { color: #1a8c40; }
.amount-debit { color: #cc2222; }

@media screen and (max-width: 640px) {
  .wallet-page {
    padding: 20px 16px;
  }

  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
