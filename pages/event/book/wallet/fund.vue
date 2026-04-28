<template>
  <div class="fund-page">
    <div class="fund-card">
      <div class="fund-header">
        <NuxtLink to="/event/book/wallet" class="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          Back to Wallet
        </NuxtLink>
        <h1 class="fund-title">Fund Wallet</h1>
        <p class="fund-sub">Add money to your Transplify wallet</p>
      </div>

      <div v-if="currentBalance !== null" class="balance-row">
        <span class="balance-label">Current Balance:</span>
        <span class="balance-value">{{ formatAmount(currentBalance) }}</span>
      </div>

      <div v-if="successMsg" class="success-banner">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M9 12l2 2 4-4M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        {{ successMsg }}
      </div>

      <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

      <div v-if="!successMsg" class="fund-form">
        <div class="form-group">
          <label class="form-label">Amount to Fund (₦)</label>
          <div class="amount-input-wrap">
            <span class="amount-prefix">₦</span>
            <input
              v-model.number="amount"
              type="number"
              class="amount-input"
              placeholder="0"
              min="500"
              step="100"
            />
          </div>
          <p class="form-hint">Minimum: ₦500</p>
        </div>

        <!-- Quick amounts -->
        <div class="quick-amounts">
          <button v-for="q in quickAmounts" :key="q" class="quick-btn" :class="{ selected: amount === q }" @click="amount = q">
            ₦{{ q.toLocaleString() }}
          </button>
        </div>

        <button
          class="pay-btn"
          :disabled="!isValidAmount || isProcessing"
          @click="initPaystack"
        >
          <span v-if="isProcessing" class="btn-spinner"></span>
          {{ isProcessing ? "Processing..." : `Pay ${amount ? formatAmount(amount) : ""}` }}
        </button>
      </div>

      <div v-else class="success-actions">
        <NuxtLink to="/event/book/wallet" class="back-wallet-btn">View Wallet Balance</NuxtLink>
        <button class="fund-more-btn" @click="resetForm">Fund More</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const { track } = useMixpanel();
const config = useRuntimeConfig();
const memberData = ref<any>(null);
const currentBalance = ref<number | null>(null);
const amount = ref<number | null>(null);
const isProcessing = ref(false);
const errorMsg = ref("");
const successMsg = ref("");

const quickAmounts = [1000, 2000, 5000, 10000];

const isValidAmount = computed(() => amount.value !== null && amount.value >= 500);
const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");

const resetForm = () => {
  successMsg.value = "";
  errorMsg.value = "";
  amount.value = null;
};

const verifyFunding = async (reference: string) => {
  isProcessing.value = true;
  errorMsg.value = "";
  try {
    const result: any = await $fetch("/api/event/book/member/wallet/fund", {
      method: "POST",
      body: { memberId: memberData.value.id, reference },
    });
    currentBalance.value = result.balance;
    track("Wallet Funded", {
      amount: result.amount,
      new_balance: result.balance,
      reference,
    });
    successMsg.value = `${formatAmount(result.amount)} successfully added to your wallet! New balance: ${formatAmount(result.balance)}`;
  } catch (err: any) {
    errorMsg.value = err?.data?.statusMessage || err?.data?.message || "Payment verification failed.";
  } finally {
    isProcessing.value = false;
  }
};

const initPaystack = () => {
  if (!isValidAmount.value || !memberData.value) return;
  errorMsg.value = "";

  const reference = `TXW-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const handler = (window as any).PaystackPop.setup({
    key: config.public.paystackPublicKey,
    email: memberData.value.email,
    amount: (amount.value as number) * 100,
    ref: reference,
    callback: (response: any) => {
      verifyFunding(response.reference).catch(() => {});
    },
    onClose: () => {},
  });
  handler.openIframe();
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (!stored) { navigateTo("/event/book/login"); return; }
    memberData.value = JSON.parse(stored);
    const walletData: any = await $fetch(`/api/event/book/member/wallet?memberId=${memberData.value.id}`);
    currentBalance.value = walletData.balance;
  } catch {
    //
  }
});
</script>

<style scoped>
.fund-page {
  max-width: 480px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.fund-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(17, 55, 104, 0.1);
  padding: 32px;
}

.fund-header {
  margin-bottom: 24px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #888;
  text-decoration: none;
  margin-bottom: 16px;
  transition: color 0.2s;
}

.back-link:hover { color: #113768; }

.fund-title {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 6px;
}

.fund-sub {
  font-size: 14px;
  color: #888;
  margin: 0;
}

.balance-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f0f4ff;
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 20px;
}

.balance-label {
  font-size: 13px;
  color: #555;
}

.balance-value {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #113768;
}

.success-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #e8f8ee;
  color: #1a8c40;
  border: 1px solid #b2dfc0;
  border-radius: 10px;
  padding: 14px 16px;
  font-size: 14px;
  margin-bottom: 20px;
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

.fund-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-label {
  font-size: 13px;
  font-weight: 700;
  color: #444;
}

.amount-input-wrap {
  display: flex;
  align-items: center;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  transition: border-color 0.2s;
}

.amount-input-wrap:focus-within {
  border-color: #113768;
}

.amount-prefix {
  padding: 0 14px;
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  background: #f8f9fa;
  height: 50px;
  display: flex;
  align-items: center;
  border-right: 1px solid #eee;
}

.amount-input {
  flex: 1;
  padding: 13px 14px;
  border: none;
  outline: none;
  font-size: 20px;
  font-family: "Lexend", sans-serif;
  font-weight: 600;
  color: #113768;
}

.form-hint {
  font-size: 12px;
  color: #aaa;
  margin: 0;
}

.quick-amounts {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.quick-btn {
  padding: 8px 14px;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  color: #555;
  cursor: pointer;
  transition: all 0.2s;
  font-family: "Lato", sans-serif;
}

.quick-btn:hover {
  border-color: #113768;
  color: #113768;
}

.quick-btn.selected {
  border-color: #113768;
  background: #113768;
  color: #fff;
}

.pay-btn {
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
}

.pay-btn:hover:not(:disabled) { background: #ef9137; }
.pay-btn:disabled { opacity: 0.55; cursor: not-allowed; }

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

.success-actions {
  display: flex;
  gap: 12px;
  flex-direction: column;
}

.back-wallet-btn {
  display: block;
  padding: 13px;
  background: #113768;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  transition: background 0.2s;
}

.back-wallet-btn:hover { background: #ef9137; }

.fund-more-btn {
  padding: 13px;
  background: transparent;
  color: #113768;
  border: 1.5px solid #113768;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}

.fund-more-btn:hover {
  background: #f0f4ff;
}
</style>
