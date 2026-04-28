<template>
  <div class="sub-page">
    <div class="page-header">
      <h1 class="page-title">Subscriptions</h1>
      <p class="page-subtitle">Manage weekly auto-bookings across all your bus routes</p>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading subscriptions...</p>
    </div>

    <template v-else>
      <!-- Active subscriptions list -->
      <div v-if="activeSubs.length" class="subs-list">
        <div
          v-for="sub in activeSubs"
          :key="sub.id"
          class="sub-card"
          :class="`sub-${sub.status}`"
        >
          <div class="sub-card-top">
            <div class="sub-status-wrap">
              <span class="sub-status-badge" :class="`badge-${sub.status}`">
                {{ sub.status }}
              </span>
              <h2 class="sub-card-title">{{ sub.bus_name }}</h2>
            </div>
            <div class="sub-amount-display">
              <span class="sub-amount">{{ formatAmount(sub.weekly_amount) }}</span>
              <span class="sub-per">/week</span>
            </div>
          </div>

          <div class="sub-details-grid">
            <div class="sub-detail-item">
              <span class="detail-label">Next Billing</span>
              <span class="detail-value">{{ formatDate(sub.next_billing_date) }}</span>
            </div>
            <div class="sub-detail-item">
              <span class="detail-label">Started</span>
              <span class="detail-value">{{ formatDate(sub.created_at) }}</span>
            </div>
          </div>

          <div v-if="sub.status === 'paused'" class="paused-info-notice">
            ⏸ Paused — no weekly charges. Resume anytime to restart automatic bookings.
          </div>

          <div
            v-if="sub.status === 'active' && (subData?.wallet_balance ?? 0) < sub.weekly_amount"
            class="low-balance-warn"
          >
            ⚠️ Wallet balance is below this weekly cost.
            <NuxtLink to="/event/book/wallet/fund" class="fund-link">Top up your wallet</NuxtLink>
            to avoid missed bookings.
          </div>

          <div
            v-if="sub.status === 'active' && isPauseBlocked(sub)"
            class="pause-block-notice"
          >
            ⏰ Pause is unavailable within 72 hours of your next trip ({{ formatDate(sub.next_billing_date) }}).
          </div>

          <div class="sub-actions">
            <button
              v-if="sub.status === 'active'"
              class="action-btn pause-btn"
              :disabled="actionLoading === sub.id + ':pause' || isPauseBlocked(sub)"
              :title="isPauseBlocked(sub) ? 'Cannot pause within 72 hours of your next trip' : ''"
              @click="updateSubscription(sub, 'pause')"
            >
              <span v-if="actionLoading === sub.id + ':pause'" class="btn-spinner"></span>
              Pause
            </button>
            <button
              v-if="sub.status === 'paused'"
              class="action-btn resume-btn"
              :disabled="actionLoading === sub.id + ':resume'"
              @click="updateSubscription(sub, 'resume')"
            >
              <span v-if="actionLoading === sub.id + ':resume'" class="btn-spinner"></span>
              Resume
            </button>
            <button
              v-if="sub.status === 'active'"
              class="action-btn cancel-btn"
              :disabled="!!actionLoading || isPauseBlocked(sub)"
              :title="isPauseBlocked(sub) ? 'Cannot cancel within 72 hours of your next trip' : ''"
              @click="openCancelConfirm(sub)"
            >
              Cancel
            </button>
            <button
              v-if="sub.logs?.length"
              class="action-btn ghost-btn"
              @click="toggleLogs(sub.id)"
            >
              {{ openLogs[sub.id] ? 'Hide' : 'Show' }} billing history
            </button>
          </div>

          <!-- Billing history (collapsed by default) -->
          <div v-if="openLogs[sub.id] && sub.logs?.length" class="log-list">
            <div v-for="log in sub.logs" :key="log.id" class="log-row">
              <div class="log-date">{{ formatDate(log.billing_date) }}</div>
              <div class="log-notes">{{ log.notes || "—" }}</div>
              <span class="log-status" :class="`log-${log.status}`">{{ log.status }}</span>
              <div class="log-amount">{{ log.amount ? formatAmount(log.amount) : "—" }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Wallet summary -->
      <div class="wallet-summary">
        <div class="wallet-summary-left">
          <span class="ws-label">Wallet Balance</span>
          <span class="ws-value">{{ formatAmount(subData?.wallet_balance ?? 0) }}</span>
        </div>
        <NuxtLink to="/event/book/wallet/fund" class="ws-action">Fund wallet →</NuxtLink>
      </div>

      <!-- Create new subscription -->
      <div class="no-sub-card">
        <!-- 
        <div class="no-sub-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M12 2v20M2 12h20" stroke="#113768" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        -->
        <h2 class="no-sub-title">
          {{ activeSubs.length ? "Subscribe to Another Bus" : "Start a Subscription" }}
        </h2>
        <p class="no-sub-desc">
          {{
            activeSubs.length
              ? "Add another weekly subscription for a different route. You can hold multiple subscriptions across different buses."
              : "Automatically reserve a seat on your chosen bus every week. Your wallet will be charged weekly."
          }}
        </p>

        <div v-if="!subData?.available_sessions?.length" class="no-buses-msg">
          <template v-if="activeSubs.length">
            You're already subscribed to every open bus. New buses will appear here when they open.
          </template>
          <template v-else>
            No open sessions are available for subscription right now.
          </template>
        </div>

        <div v-if="!activeSubs.length && (subData?.wallet_balance ?? 0) === 0" class="wallet-guide-notice">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div>
            <strong>Fund your wallet first</strong>
            <p style="margin:4px 0 8px;font-weight:400;">You need wallet balance to activate a subscription. Each week the cost is automatically deducted.</p>
            <NuxtLink to="/event/book/wallet/fund" class="wallet-guide-btn">Fund Wallet →</NuxtLink>
          </div>
        </div>

        <form v-else class="sub-form" @submit.prevent="openSubscribeConfirm">
          <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

          <div class="form-group">
            <label class="form-label">Select Bus / Route <span class="req">*</span></label>
            <SearchCombobox
              v-model="createForm.bus_id"
              :options="availableBuses.map(b => ({ value: b.bus_id, label: b.label }))"
              placeholder="Type to search bus..."
              empty-message="No matching bus found"
              @change="onBusChange"
            />
          </div>

          <div v-if="createForm.bus_id" class="form-group">
            <label class="form-label">Select Date(s) <span class="req">*</span></label>
            <select
              v-model="createForm.session_id"
              class="form-select"
              required
              @change="createForm.weeks = 2"
            >
              <option value="">Choose a date...</option>
              <option v-for="s in filteredSessions" :key="s.session_id" :value="s.session_id">
                {{ formatSessionLabel(s) }}
              </option>
            </select>
          </div>

          <div v-if="weekOptions.length > 0" class="form-group">
            <label class="form-label">Subscription Duration</label>
            <select v-model="createForm.weeks" class="form-select">
              <option v-for="w in weekOptions" :key="w" :value="w">{{ w }} weeks</option>
            </select>
          </div>

          <div v-if="selectedSession" class="cost-summary">
            <div class="cost-row">
              <span>Weekly cost</span>
              <span class="cost-val">{{ formatAmount(selectedSession.weekly_amount) }}</span>
            </div>
            <div v-if="selectedSession.pickup_location" class="cost-row">
              <span>Pickup</span>
              <span class="cost-val">{{ selectedSession.pickup_location }}</span>
            </div>
            <div v-if="selectedSession.dropoff_location" class="cost-row">
              <span>Dropoff</span>
              <span class="cost-val">{{ selectedSession.dropoff_location }}</span>
            </div>
            <div v-if="sessionDateCount > 1" class="cost-row">
              <span>Required balance ({{ createForm.weeks }} weeks)</span>
              <span class="cost-val">{{
                formatAmount(selectedSession.weekly_amount * createForm.weeks)
              }}</span>
            </div>
            <div
              class="cost-row"
              :class="{
                'cost-warn':
                  sessionDateCount > 1 &&
                  (subData?.wallet_balance ?? 0) <
                    selectedSession.weekly_amount * createForm.weeks,
              }"
            >
              <span>Your balance</span>
              <span class="cost-val">{{ formatAmount(subData?.wallet_balance ?? 0) }}</span>
            </div>
          </div>

          <div
            v-if="selectedSession && (subData?.wallet_balance ?? 0) < selectedSession.weekly_amount"
            class="insufficient-banner"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px">
              <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>
              Insufficient balance. You need at least
              <strong>{{ formatAmount(selectedSession.weekly_amount) }}</strong> to activate.
              <NuxtLink to="/event/book/wallet/fund" class="fund-link">Fund wallet →</NuxtLink>
            </span>
          </div>

          <button
            type="submit"
            class="create-sub-btn"
            :disabled="isCreating || !createForm.session_id || (selectedSession && (subData?.wallet_balance ?? 0) < selectedSession.weekly_amount)"
          >
            <span v-if="isCreating" class="btn-spinner"></span>
            {{ isCreating ? "Activating..." : "Activate Subscription" }}
          </button>
        </form>
      </div>

      <!-- Subscribe Confirm Dialog -->
      <div v-if="showSubscribeConfirm" class="dialog-overlay" @click.self="showSubscribeConfirm = false">
        <div class="dialog">
          <h3 class="dialog-title">Confirm Subscription</h3>
          <p class="dialog-body">
            You're about to subscribe to <strong>{{ selectedSession ? availableBuses.find(b => b.bus_id === createForm.bus_id)?.label : '' }}</strong>.
          </p>
          <div class="dialog-summary">
            <div class="dialog-summary-row">
              <span>Weekly cost</span>
              <span>{{ formatAmount(selectedSession?.weekly_amount ?? 0) }}</span>
            </div>
            <div v-if="sessionDateCount > 1" class="dialog-summary-row">
              <span>Duration</span>
              <span>{{ createForm.weeks }} weeks</span>
            </div>
            <div class="dialog-summary-row dialog-summary-deduct">
              <span>Deducted now (week 1)</span>
              <span class="deduct-amount">–{{ formatAmount(selectedSession?.weekly_amount ?? 0) }}</span>
            </div>
          </div>
          <div class="dialog-actions">
            <button class="dialog-cancel" @click="showSubscribeConfirm = false">Go Back</button>
            <button
              class="dialog-confirm dialog-confirm--green"
              :disabled="isCreating"
              @click="createSubscription"
            >
              <span v-if="isCreating" class="btn-spinner"></span>
              {{ isCreating ? 'Activating…' : 'Yes, Activate' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Cancel Confirm Dialog -->
      <div v-if="cancelTarget" class="dialog-overlay" @click.self="cancelTarget = null">
        <div class="dialog">
          <h3 class="dialog-title">Cancel Subscription?</h3>
          <p class="dialog-body">
            Cancel your <strong>{{ cancelTarget.bus_name }}</strong> subscription? You can always subscribe again later.
          </p>
          <div class="dialog-actions">
            <button class="dialog-cancel" @click="cancelTarget = null">Keep it</button>
            <button
              class="dialog-confirm"
              :disabled="actionLoading === cancelTarget.id + ':cancel'"
              @click="updateSubscription(cancelTarget, 'cancel')"
            >
              <span v-if="actionLoading === cancelTarget.id + ':cancel'" class="btn-spinner"></span>
              Yes, Cancel
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- Toast -->
    <div v-if="toast.show" class="toast" :class="`toast-${toast.type}`">
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-book", middleware: "event-book-auth" });

const { track } = useMixpanel();

interface Subscription {
  id: string;
  bus_id: string;
  bus_name: string;
  weekly_amount: number;
  status: "active" | "paused" | "cancelled";
  next_billing_date: string | null;
  created_at: string;
  logs?: any[];
}

const subData = ref<any>(null);
const isLoading = ref(true);
const isCreating = ref(false);
const actionLoading = ref<string | null>(null);
const cancelTarget = ref<Subscription | null>(null);
const showSubscribeConfirm = ref(false);
const errorMsg = ref("");
const memberId = ref("");
const openLogs = reactive<Record<string, boolean>>({});
const toast = reactive({ show: false, message: "", type: "success" });

const createForm = reactive({ bus_id: "", session_id: "", weeks: 2 });

const onBusChange = (value: string) => {
  if (!value) {
    createForm.session_id = "";
    createForm.weeks = 2;
  } else if (value !== createForm.bus_id) {
    createForm.session_id = "";
  }
};

const activeSubs = computed<Subscription[]>(() => subData.value?.subscriptions || []);

const formatAmount = (n: number) => "₦" + (n || 0).toLocaleString("en-NG");
const formatDate = (d: string | null) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const availableBuses = computed(() => {
  const sessions: any[] = subData.value?.available_sessions || [];
  const seen = new Set();
  const buses: { bus_id: string; label: string }[] = [];
  for (const s of sessions) {
    if (!seen.has(s.bus_id)) {
      seen.add(s.bus_id);
      buses.push({
        bus_id: s.bus_id,
        label: s.bus_name ? `${s.bus_name} (${s.session_key})` : s.session_key,
      });
    }
  }
  return buses;
});

const filteredSessions = computed(() => {
  if (!createForm.bus_id) return [];
  return (subData.value?.available_sessions || []).filter(
    (s: any) => s.bus_id === createForm.bus_id,
  );
});

const selectedSession = computed(() => {
  if (!createForm.session_id || !subData.value?.available_sessions) return null;
  return (
    subData.value.available_sessions.find(
      (s: any) => s.session_id === createForm.session_id,
    ) ?? null
  );
});

const sessionDateCount = computed(() => {
  const wd = selectedSession.value?.week_date || "";
  if (!wd.trim()) return 0;
  return wd.split(",").filter((d: string) => d.trim()).length;
});

const isPauseBlocked = (sub: Subscription): boolean => {
  if (!sub.next_billing_date) return false;
  const tripDate = new Date(sub.next_billing_date);
  const now = new Date();
  const hoursUntilTrip = (tripDate.getTime() - now.getTime()) / (1000 * 60 * 60);
  return hoursUntilTrip <= 72;
};

const weekOptions = computed(() => {
  const max = Math.min(sessionDateCount.value, 5);
  if (max < 2) return [];
  return Array.from({ length: max - 1 }, (_, i) => i + 2);
});

const formatSessionLabel = (s: any): string => {
  const dates = (s.week_date || "")
    .split(",")
    .map((d: string) =>
      new Date(d.trim()).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
      }),
    )
    .join(", ");
  return `${dates} — ₦${(s.weekly_amount || 0).toLocaleString()}/week`;
};

const showToast = (message: string, type: "success" | "error" = "success") => {
  toast.message = message;
  toast.type = type;
  toast.show = true;
  setTimeout(() => { toast.show = false; }, 3500);
};

const toggleLogs = (subId: string) => {
  openLogs[subId] = !openLogs[subId];
};

const openSubscribeConfirm = () => {
  showSubscribeConfirm.value = true;
};

const openCancelConfirm = (sub: Subscription) => {
  cancelTarget.value = sub;
};

const loadData = async () => {
  subData.value = await $fetch(
    `/api/event/book/member/subscription?memberId=${memberId.value}`,
  );
};

const createSubscription = async () => {
  isCreating.value = true;
  showSubscribeConfirm.value = false;
  errorMsg.value = "";
  try {
    const result: any = await $fetch(
      "/api/event/book/member/subscription/create",
      {
        method: "POST",
        body: {
          memberId: memberId.value,
          session_id: createForm.session_id,
          weeks: createForm.weeks,
        },
      },
    );
    track("Subscription Created", {
      bus_id: createForm.bus_id,
      weeks: createForm.weeks,
      weekly_amount: result.weekly_amount,
      next_billing_date: result.subscription?.next_billing_date,
    });
    navigateTo({
      path: "/event/book/subscription/confirm",
      query: {
        weekly_amount: result.weekly_amount,
        next_billing_date: result.subscription?.next_billing_date,
      },
    });
  } catch (err: any) {
    errorMsg.value =
      err?.data?.statusMessage ||
      err?.data?.message ||
      "Failed to create subscription.";
  } finally {
    isCreating.value = false;
  }
};

const updateSubscription = async (sub: Subscription, action: string) => {
  if (actionLoading.value) return;
  actionLoading.value = sub.id + ":" + action;
  cancelTarget.value = null;
  try {
    await $fetch("/api/event/book/member/subscription/update", {
      method: "POST",
      body: {
        memberId: memberId.value,
        subscription_id: sub.id,
        action,
      },
    });
    const actionCapitalized = action.charAt(0).toUpperCase() + action.slice(1);
    track(`Subscription ${actionCapitalized}d`, {
      subscription_id: sub.id,
      bus_name: sub.bus_name,
      weekly_amount: sub.weekly_amount,
    });
    const labels: Record<string, string> = {
      pause: "Subscription paused.",
      resume: "Subscription resumed.",
      cancel: "Subscription cancelled.",
    };
    showToast(labels[action] || "Updated.");
    await loadData();
  } catch (err: any) {
    showToast(err?.data?.statusMessage || "Action failed.", "error");
  } finally {
    actionLoading.value = null;
  }
};

onMounted(async () => {
  try {
    const stored = localStorage.getItem("event_member");
    if (!stored) {
      navigateTo("/event/book/login");
      return;
    }
    memberId.value = JSON.parse(stored).id;
    await loadData();
  } catch {
    //
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.sub-page {
  max-width: 780px;
  margin: 0 auto;
  padding: 32px 24px;
  font-family: "Lato", sans-serif;
}

.page-header { margin-bottom: 24px; }
.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}
.page-subtitle { font-size: 14px; color: #888; margin: 0; }

.loading-state { text-align: center; padding: 80px 20px; color: #888; }
.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 12px;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Subscriptions list */
.subs-list { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }

.sub-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.08);
  padding: 22px;
  border-left: 4px solid #e0e0e0;
}
.sub-active { border-left-color: #1a8c40; }
.sub-paused { border-left-color: #b07c00; }

.sub-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}
.sub-status-wrap { display: flex; flex-direction: column; gap: 6px; }

.sub-status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
  width: fit-content;
}
.badge-active { background: #e8f8ee; color: #1a8c40; }
.badge-paused { background: #fff8e6; color: #b07c00; }
.badge-cancelled { background: #fff0f0; color: #cc2222; }

.sub-card-title {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #113768;
  margin: 0;
}

.sub-amount-display { text-align: right; }
.sub-amount {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
}
.sub-per { font-size: 13px; color: #888; margin-left: 2px; }

.sub-details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}
.sub-detail-item { display: flex; flex-direction: column; gap: 3px; }
.detail-label {
  font-size: 10px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.detail-value { font-size: 13px; font-weight: 600; color: #333; }

.low-balance-warn,
.paused-info-notice {
  background: #fff8e6;
  color: #b07c00;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 14px;
}
.pause-block-notice {
  background: #fff0e6;
  color: #c25700;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 12px;
  border: 1px solid #f5c08a;
}
.fund-link { color: #113768; font-weight: 700; text-decoration: none; }
.fund-link:hover { text-decoration: underline; }

.sub-actions { display: flex; gap: 8px; flex-wrap: wrap; }

.action-btn {
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
}
.pause-btn { background: #fff8e6; color: #b07c00; }
.pause-btn:hover:not(:disabled) { background: #ffecc7; }
.resume-btn { background: #e8f8ee; color: #1a8c40; }
.resume-btn:hover:not(:disabled) { background: #d0f0da; }
.cancel-btn { background: #fff0f0; color: #cc2222; }
.cancel-btn:hover:not(:disabled) { background: #ffd8d8; }
.ghost-btn { background: #f4f6f9; color: #555; border: 1.5px solid #e0e0e0; }
.ghost-btn:hover:not(:disabled) { border-color: #113768; color: #113768; }
.action-btn:disabled { opacity: 0.55; cursor: not-allowed; }

.log-list {
  margin-top: 14px;
  border-top: 1px solid #f0f0f0;
  padding-top: 12px;
  display: flex;
  flex-direction: column;
}
.log-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f7f7f7;
  font-size: 12px;
}
.log-row:last-child { border-bottom: none; }
.log-date { color: #555; font-weight: 600; min-width: 100px; }
.log-notes { flex: 1; color: #888; }
.log-status { padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 700; text-transform: capitalize; }
.log-processed { background: #e8f8ee; color: #1a8c40; }
.log-failed { background: #fff0f0; color: #cc2222; }
.log-skipped { background: #fff8e6; color: #b07c00; }
.log-amount { font-weight: 700; color: #113768; min-width: 75px; text-align: right; font-size: 12px; }

/* Wallet summary strip */
.wallet-summary {
  background: #f0f4ff;
  border: 1px solid #d8e2f5;
  border-radius: 12px;
  padding: 14px 18px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.wallet-summary-left { display: flex; flex-direction: column; gap: 3px; }
.ws-label { font-size: 11px; font-weight: 700; color: #7a9ac9; text-transform: uppercase; letter-spacing: 0.05em; }
.ws-value { font-family: "Lexend", sans-serif; font-size: 20px; font-weight: 700; color: #113768; }
.ws-action { font-size: 13px; font-weight: 700; color: #113768; text-decoration: none; }
.ws-action:hover { color: #ef9137; }

/* Create subscription card */
.no-sub-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.08);
  padding: 28px;
}
.no-sub-icon {
  width: 56px;
  height: 56px;
  background: #e8f0fb;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}
.no-sub-title {
  font-family: "Lexend", sans-serif;
  font-size: 19px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}
.no-sub-desc {
  font-size: 14px;
  color: #777;
  margin: 0 0 22px;
  max-width: 520px;
  line-height: 1.6;
}
.no-buses-msg {
  background: #fff8e6;
  color: #b07c00;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 13px;
}

.wallet-guide-notice {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #eef3ff;
  border: 1.5px solid #c7d8f8;
  color: #1a3a6e;
  border-radius: 10px;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 18px;
}
.wallet-guide-btn {
  display: inline-block;
  padding: 7px 16px;
  background: #113768;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  transition: background 0.2s;
}
.wallet-guide-btn:hover { background: #ef9137; }

/* Search combobox styles are scoped inside SearchCombobox.vue */

.sub-form { max-width: 520px; display: flex; flex-direction: column; gap: 16px; }
.error-banner {
  background: #fff0f0;
  color: #cc2222;
  border: 1px solid #fcc;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
}
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 13px; font-weight: 700; color: #444; }
.req { color: #dc3545; }
.form-select {
  padding: 12px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fff;
  outline: none;
  cursor: pointer;
}
.form-select:focus { border-color: #113768; }

.cost-summary {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cost-row { display: flex; justify-content: space-between; font-size: 13px; color: #666; gap: 12px; }
.cost-val { font-weight: 700; color: #333; text-align: right; }
.cost-warn .cost-val { color: #cc2222; }

.insufficient-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #fff0f0;
  border: 1px solid #fcc;
  color: #cc2222;
  border-radius: 9px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.55;
}
.insufficient-banner .fund-link { color: #cc2222; font-weight: 700; text-decoration: underline; margin-left: 4px; }

.create-sub-btn {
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
.create-sub-btn:hover:not(:disabled) { background: #ef9137; }
.create-sub-btn:disabled { opacity: 0.55; cursor: not-allowed; }

.btn-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* Cancel Dialog */
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.dialog {
  background: #fff;
  border-radius: 14px;
  padding: 28px 24px;
  max-width: 380px;
  width: 100%;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}
.dialog-title {
  font-family: "Lexend", sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 8px;
}
.dialog-body { font-size: 14px; color: #666; margin: 0 0 20px; line-height: 1.5; }
.dialog-actions { display: flex; gap: 10px; }
.dialog-cancel {
  flex: 1;
  padding: 10px;
  background: #f4f6f9;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  color: #555;
}
.dialog-summary {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dialog-summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #555;
}
.dialog-summary-row span:last-child { font-weight: 700; color: #333; }
.dialog-summary-deduct {
  border-top: 1px dashed #e0e0e0;
  padding-top: 8px;
  margin-top: 2px;
}
.deduct-amount { color: #cc2222 !important; }

.dialog-confirm--green {
  background: #1a8c40 !important;
}
.dialog-confirm--green:hover:not(:disabled) { background: #157034 !important; }

.dialog-confirm {
  flex: 1;
  padding: 10px;
  background: #cc2222;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.2s;
}
.dialog-confirm:hover:not(:disabled) { background: #a81a1a; }
.dialog-confirm:disabled { opacity: 0.65; cursor: not-allowed; }

/* Toast */
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  animation: slideUp 0.3s ease;
  max-width: 320px;
}
.toast-success { background: #e8f8ee; color: #1a8c40; border: 1px solid #b2dfc0; }
.toast-error { background: #fff0f0; color: #cc2222; border: 1px solid #fcc; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media screen and (max-width: 640px) {
  .sub-page { padding: 20px 16px; }
  .sub-details-grid { grid-template-columns: 1fr; }
  .no-sub-card { padding: 20px; }
  .sub-amount { font-size: 20px; }
}
</style>
