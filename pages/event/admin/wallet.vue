<template>
  <div class="payments-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Payments</h1>
        <p class="page-subtitle">
          Manage collections and payout account per event
        </p>
      </div>
    </div>

    <div v-if="toast.show" class="toast" :class="`toast-${toast.type}`">
      {{ toast.message }}
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading payments...</p>
    </div>

    <div v-else-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

    <template v-else>
      <div class="top-grid">
        <!-- Balance Card -->
        <div class="balance-card">
          <p class="balance-label">Total Amount Received</p>
          <p class="balance-amount">
            ₦{{ (data.balance || 0).toLocaleString("en-NG") }}
          </p>
          <p class="balance-note">Credited after trip completion</p>
        </div>

        <!-- Bank Account Details -->
        <div class="card bank-card">
          <div class="card-title-row">
            <h2 class="card-title">Payout Account</h2>
            <button
              v-if="!isEditingBank"
              class="edit-bank-btn"
              @click="startEditBank"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path
                  d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Edit
            </button>
          </div>

          <!-- View mode -->
          <template v-if="!isEditingBank">
            <div v-if="data.account_number" class="bank-details">
              <div class="bank-detail-row">
                <span class="bank-detail-label">Bank</span>
                <span class="bank-detail-value">{{ data.bank_name }}</span>
              </div>
              <div class="bank-detail-row">
                <span class="bank-detail-label">Account Number</span>
                <span class="bank-detail-value acct-num">{{
                  data.account_number
                }}</span>
              </div>
              <div class="bank-detail-row">
                <span class="bank-detail-label">Account Name</span>
                <span class="bank-detail-value">{{ data.account_name }}</span>
              </div>
            </div>
            <div v-else class="bank-empty">
              <p>No payout account saved yet.</p>
              <button class="add-bank-btn" @click="startEditBank">
                + Add Account Details
              </button>
            </div>
          </template>

          <!-- Edit mode -->
          <template v-else>
            <div class="form-group">
              <label class="form-label">Bank Name</label>
              <input
                v-model="bankForm.bank_name"
                type="text"
                class="form-input"
                placeholder="e.g. First Bank, Access Bank"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Account Number</label>
              <input
                v-model="bankForm.account_number"
                type="text"
                class="form-input"
                placeholder="10-digit account number"
                maxlength="10"
              />
            </div>
            <div class="form-group">
              <label class="form-label">Account Name</label>
              <input
                v-model="bankForm.account_name"
                type="text"
                class="form-input"
                placeholder="Name on the account"
              />
            </div>
            <p v-if="bankError" class="error-msg">{{ bankError }}</p>
            <div class="edit-actions">
              <button
                class="save-btn"
                @click="saveBankDetails"
                :disabled="isSavingBank"
              >
                {{ isSavingBank ? "Saving..." : "Save Account" }}
              </button>
              <button class="cancel-btn" @click="cancelEditBank">Cancel</button>
            </div>
          </template>
        </div>
      </div>

      <!-- Per-Event Breakdown -->
      <div class="card section-card">
        <h2 class="card-title">Events</h2>

        <div v-if="!data.eventBreakdown?.length" class="empty-state">
          <p>No events found. Create an event to start collecting payments.</p>
        </div>

        <div v-else class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Event Key</th>
                <th>Date(s)</th>
                <th>Seats</th>
                <th>Price/Seat</th>
                <th>Paid Seats</th>
                <th>Pending</th>
                <th>Amount Received</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="ev in data.eventBreakdown" :key="ev.session_key">
                <td>
                  <span class="key-badge">{{ ev.session_key }}</span>
                </td>
                <td class="td-date">
                  <div
                    v-for="(d, i) in splitDates(ev.week_date)"
                    :key="i"
                    class="date-line"
                  >
                    {{ formatDate(d) }}
                  </div>
                </td>
                <td>{{ ev.seats_available }}</td>
                <td>
                  ₦{{ (ev.amount_per_seat || 0).toLocaleString("en-NG") }}
                </td>
                <td>
                  <span class="paid-badge">{{ ev.paid_seats }}</span>
                </td>
                <td>
                  <span v-if="ev.pending_seats > 0" class="pending-badge">{{
                    ev.pending_seats
                  }}</span>
                  <span v-else class="none-badge">—</span>
                </td>
                <td class="td-collected">
                  ₦{{ (ev.total_collected || 0).toLocaleString("en-NG") }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-admin", middleware: "event-admin" });

interface PaymentData {
  balance: number;
  enabled: boolean;
  transactions: {
    id: string;
    type: string;
    amount: number;
    description: string;
    created_at: string;
  }[];
  eventBreakdown: {
    session_key: string;
    week_date: string;
    seats_available: number;
    amount_per_seat: number;
    paid_seats: number;
    pending_seats: number;
    total_collected: number;
  }[];
  bank_name: string;
  account_number: string;
  account_name: string;
}

const adminData = ref<{ id: string } | null>(null);
const isLoading = ref(true);
const isEditingBank = ref(false);
const isSavingBank = ref(false);
const bankError = ref("");
const errorMsg = ref("");
const toast = reactive({ show: false, message: "", type: "success" });

const data = ref<PaymentData>({
  balance: 0,
  enabled: true,
  transactions: [],
  eventBreakdown: [],
  bank_name: "",
  account_number: "",
  account_name: "",
});

const bankForm = reactive({
  bank_name: "",
  account_number: "",
  account_name: "",
});

const showToast = (message: string, type: "success" | "error" = "success") => {
  toast.message = message;
  toast.type = type;
  toast.show = true;
  setTimeout(() => {
    toast.show = false;
  }, 3500);
};

const formatDate = (d: string) => {
  if (!d) return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const splitDates = (weekDate: string) => {
  if (!weekDate) return [];
  return weekDate
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean);
};

const formatTime = (dateStr: string) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const loadData = async (adminId: string) => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const res: any = await $fetch(`/api/event/admin/wallet?adminId=${adminId}`);
    data.value = {
      balance: res.balance ?? 0,
      enabled: res.enabled ?? true,
      transactions: res.transactions ?? [],
      eventBreakdown: res.eventBreakdown ?? [],
      bank_name: res.bank_name ?? "",
      account_number: res.account_number ?? "",
      account_name: res.account_name ?? "",
    };
  } catch (err: any) {
    errorMsg.value = err?.data?.statusMessage || "Failed to load payment data.";
  } finally {
    isLoading.value = false;
  }
};

const startEditBank = () => {
  bankForm.bank_name = data.value.bank_name;
  bankForm.account_number = data.value.account_number;
  bankForm.account_name = data.value.account_name;
  bankError.value = "";
  isEditingBank.value = true;
};

const cancelEditBank = () => {
  isEditingBank.value = false;
  bankError.value = "";
};

const saveBankDetails = async () => {
  bankError.value = "";
  if (
    !bankForm.bank_name.trim() ||
    !bankForm.account_number.trim() ||
    !bankForm.account_name.trim()
  ) {
    bankError.value = "All fields are required.";
    return;
  }
  if (!/^\d{10}$/.test(bankForm.account_number.trim())) {
    bankError.value = "Account number must be exactly 10 digits.";
    return;
  }
  isSavingBank.value = true;
  try {
    const res: any = await $fetch("/api/event/admin/payment-details", {
      method: "POST",
      body: { adminId: adminData.value?.id, ...bankForm },
    });
    data.value.bank_name = res.bank_name;
    data.value.account_number = res.account_number;
    data.value.account_name = res.account_name;
    isEditingBank.value = false;
    showToast("Payout account saved successfully!");
  } catch (err: any) {
    bankError.value =
      err?.data?.statusMessage || "Failed to save account details.";
  } finally {
    isSavingBank.value = false;
  }
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) {
      adminData.value = JSON.parse(stored);
      loadData(adminData.value!.id);
    }
  } catch {
    errorMsg.value = "Session error.";
    isLoading.value = false;
  }
});
</script>

<style scoped>
.payments-page {
  font-family: "Lato", sans-serif;
}

.page-header {
  margin-bottom: 24px;
}
.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}
.page-subtitle {
  font-size: 14px;
  color: #777;
  margin: 0;
}

.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  animation: slideIn 0.3s ease;
  max-width: 320px;
}
.toast-success {
  background: #e8f8ee;
  color: #1a8c40;
  border: 1px solid #b2dfc0;
}
.toast-error {
  background: #fff0f0;
  color: #cc2222;
  border: 1px solid #fcc;
}
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Top grid */
.top-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
  margin-bottom: 20px;
  align-items: start;
}

.balance-card {
  background: linear-gradient(135deg, #113768 0%, #1a4e94 100%);
  border-radius: 16px;
  padding: 28px 24px;
  box-shadow: 0 4px 20px rgba(17, 55, 104, 0.25);
}
.balance-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 8px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.balance-amount {
  font-family: "Lexend", sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 10px;
}
.balance-note {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.card {
  background: #fff;
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
}
.bank-card {
}

.card-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.card-title {
  font-family: "Lexend", sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #113768;
  margin: 0;
}

.edit-bank-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 14px;
  background: #f4f6f9;
  color: #113768;
  border: 1.5px solid #dde2ea;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition: border-color 0.2s;
}
.edit-bank-btn:hover {
  border-color: #113768;
}

.bank-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bank-detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: #f9f9f9;
  border-radius: 8px;
}
.bank-detail-label {
  font-size: 12px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
}
.bank-detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #222;
}
.acct-num {
  font-family: "Lexend", sans-serif;
  letter-spacing: 2px;
}

.bank-empty {
  text-align: center;
  padding: 24px 0;
  color: #aaa;
}
.bank-empty p {
  margin: 0 0 14px;
  font-size: 14px;
}
.add-bank-btn {
  padding: 10px 20px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}
.add-bank-btn:hover {
  background: #ef9137;
}

/* Form */
.form-group {
  margin-bottom: 14px;
}
.form-label {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: #555;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.form-input {
  width: 100%;
  padding: 11px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  color: #333;
  font-family: "Lato", sans-serif;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.form-input:focus {
  border-color: #113768;
}
.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 12px;
  padding: 8px 12px;
  background: #fff5f5;
  border-radius: 8px;
}
.edit-actions {
  display: flex;
  gap: 10px;
}
.save-btn {
  flex: 1;
  padding: 11px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}
.save-btn:hover:not(:disabled) {
  background: #ef9137;
}
.save-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.cancel-btn {
  padding: 11px 18px;
  background: #f4f6f9;
  color: #555;
  border: 1.5px solid #dde2ea;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
}
.cancel-btn:hover {
  border-color: #113768;
}

/* Section cards */
.section-card {
  margin-bottom: 20px;
}
.section-card .card-title {
  margin-bottom: 20px;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
}
.data-table th {
  text-align: left;
  padding: 11px 16px;
  font-size: 11px;
  font-weight: 700;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  white-space: nowrap;
}
.data-table td {
  padding: 13px 16px;
  font-size: 14px;
  color: #444;
  border-bottom: 1px solid #f7f7f7;
}
.data-table tbody tr:last-child td {
  border-bottom: none;
}
.data-table tbody tr:hover td {
  background: #fdf9f3;
}

.key-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #fdf2e3;
  color: #b06000;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  font-family: "Lexend", sans-serif;
  letter-spacing: 1px;
}
.paid-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #e8f8ee;
  color: #1a8c40;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.pending-badge {
  display: inline-block;
  padding: 3px 10px;
  background: #fff8e6;
  color: #b07c00;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.none-badge {
  color: #ddd;
}
.td-collected {
  font-weight: 700;
  color: #1a8c40;
}
.td-date {
  color: #666;
  font-size: 13px;
}
.date-line {
  white-space: nowrap;
  line-height: 1.9;
}

.tx-count {
  font-size: 12px;
  color: #aaa;
}
.type-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.type-credit {
  background: #e8f8ee;
  color: #1a8c40;
}
.type-debit {
  background: #fff0f0;
  color: #cc2222;
}
.td-amount {
  font-weight: 700;
  font-size: 15px;
}
.amount-credit {
  color: #1a8c40;
}
.amount-debit {
  color: #cc2222;
}
.td-desc {
  color: #666;
  max-width: 240px;
}
.td-time {
  color: #aaa;
  font-size: 12px;
  white-space: nowrap;
}

/* States */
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
  margin: 0 auto 12px;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.error-banner {
  background: #fff0f0;
  color: #cc2222;
  border-radius: 10px;
  padding: 14px 18px;
  font-size: 14px;
  margin-bottom: 20px;
}
.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #aaa;
  font-size: 14px;
}
.empty-state p {
  margin: 0;
}

@media screen and (max-width: 768px) {
  .top-grid {
    grid-template-columns: 1fr;
  }
}
</style>
