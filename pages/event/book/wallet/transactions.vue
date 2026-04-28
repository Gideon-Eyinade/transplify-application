<template>
  <div class="txns-page">
    <div class="page-header">
      <div>
        <NuxtLink to="/event/book/wallet" class="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          Back to Wallet
        </NuxtLink>
        <h1 class="page-title">Transaction History</h1>
        <p class="page-subtitle">Full record of all wallet activity</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="filter-bar">
      <select v-model="typeFilter" class="filter-select">
        <option value="all">All Types</option>
        <option value="credit">Credits</option>
        <option value="debit">Debits</option>
      </select>
      <select v-model="statusFilter" class="filter-select">
        <option value="all">All Statuses</option>
        <option value="success">Success</option>
        <option value="pending">Pending</option>
        <option value="failed">Failed</option>
      </select>
      <button class="apply-btn" @click="loadPage(1)" :disabled="isLoading">Apply</button>
    </div>

    <div class="section-card">
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading transactions...</p>
      </div>

      <div v-else-if="!transactions.length" class="empty-state">
        <p>No transactions found{{ typeFilter !== 'all' || statusFilter !== 'all' ? ' matching these filters' : '' }}.</p>
      </div>

      <div v-else>
        <div class="tx-list">
          <div v-for="tx in transactions" :key="tx.id" class="tx-row">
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
              <p class="tx-meta">{{ formatDateTime(tx.created_at) }}</p>
            </div>
            <div class="tx-right">
              <p class="tx-amount" :class="tx.type === 'credit' ? 'amount-credit' : 'amount-debit'">
                {{ tx.type === 'credit' ? '+' : '-' }}{{ formatAmount(tx.amount) }}
              </p>
              <span class="tx-status" :class="`status-${tx.status}`">{{ tx.status }}</span>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="pagination">
          <button class="pg-btn" :disabled="currentPage === 1" @click="loadPage(currentPage - 1)">← Prev</button>
          <span class="pg-info">Page {{ currentPage }} of {{ totalPages }}</span>
          <button class="pg-btn" :disabled="currentPage === totalPages" @click="loadPage(currentPage + 1)">Next →</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const memberId = ref("");
const transactions = ref<any[]>([]);
const isLoading = ref(true);
const typeFilter = ref("all");
const statusFilter = ref("all");
const currentPage = ref(1);
const totalPages = ref(1);

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");
const formatDateTime = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

const loadPage = async (page: number) => {
  if (!memberId.value) return;
  isLoading.value = true;
  try {
    const params = new URLSearchParams({ memberId: memberId.value, page: String(page) });
    if (typeFilter.value !== "all") params.set("type", typeFilter.value);
    if (statusFilter.value !== "all") params.set("status", statusFilter.value);
    const data: any = await $fetch(`/api/event/book/member/wallet/transactions?${params}`);
    transactions.value = data.transactions;
    currentPage.value = data.page;
    totalPages.value = data.pages;
  } catch {
    //
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  const stored = localStorage.getItem("event_member");
  if (!stored) { navigateTo("/event/book/login"); return; }
  memberId.value = JSON.parse(stored).id;
  await loadPage(1);
});
</script>

<style scoped>
.txns-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.page-header {
  margin-bottom: 20px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #888;
  text-decoration: none;
  margin-bottom: 10px;
  transition: color 0.2s;
}

.back-link:hover { color: #113768; }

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

.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 9px 14px;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 13px;
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fff;
  outline: none;
  cursor: pointer;
}

.filter-select:focus { border-color: #113768; }

.apply-btn {
  padding: 9px 18px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}

.apply-btn:hover:not(:disabled) { background: #ef9137; }
.apply-btn:disabled { opacity: 0.65; cursor: not-allowed; }

.section-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
  overflow: hidden;
}

.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: #888;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 10px;
}

@keyframes spin { to { transform: rotate(360deg); } }

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #aaa;
  font-size: 14px;
}

.tx-list { display: flex; flex-direction: column; }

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

.tx-info { flex: 1; min-width: 0; }

.tx-desc {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tx-meta { font-size: 11px; color: #aaa; margin: 0; }

.tx-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
}

.tx-amount { font-size: 14px; font-weight: 700; margin: 0; }
.amount-credit { color: #1a8c40; }
.amount-debit { color: #cc2222; }

.tx-status {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 4px;
}

.status-success { background: #e8f8ee; color: #1a8c40; }
.status-failed { background: #fff0f0; color: #cc2222; }
.status-pending { background: #fff8e6; color: #b07c00; }

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
}

.pg-btn {
  padding: 7px 14px;
  border: 1.5px solid #ddd;
  border-radius: 7px;
  background: #fff;
  font-size: 13px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}

.pg-btn:hover:not(:disabled) { border-color: #113768; color: #113768; }
.pg-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.pg-info { font-size: 13px; color: #777; }

@media screen and (max-width: 600px) {
  .txns-page { padding: 20px 16px; }
}
</style>
