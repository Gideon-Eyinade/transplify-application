<template>
  <div class="dashboard-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Subscribers</h1>
        <p class="page-subtitle">Everyone who has booked through your session links</p>
      </div>
      <button class="action-btn" @click="fetchData" :disabled="isLoading">
        {{ isLoading ? "Loading..." : "Refresh" }}
      </button>
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading subscribers...</p>
    </div>

    <div v-else-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

    <template v-else>
      <!-- Summary stat cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon--blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Total Subscribers</p>
            <p class="stat-value">{{ data.totals.all }}</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon--green">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" stroke-width="2"/>
              <path d="M8 12.5l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Paid</p>
            <p class="stat-value">{{ data.totals.paid }}</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon--orange">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
              <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Pending</p>
            <p class="stat-value">{{ data.totals.pending }}</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon stat-icon--purple">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3z" fill="currentColor"/>
              <path d="M8 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Subscribed</p>
            <p class="stat-value">{{ data.totals.subscribed }}</p>
          </div>
        </div>
      </div>

      <!-- Filter bar -->
      <div class="filter-bar">
        <input
          v-model="search"
          class="filter-input"
          placeholder="Search by name, phone or email..."
        />
        <select v-model="filterSession" class="filter-select">
          <option value="">All Sessions</option>
          <option v-for="s in data.sessions" :key="s.id" :value="s.session_key">
            {{ s.session_key }} · {{ formatDate(s.week_date) }}
          </option>
        </select>
        <select v-model="filterStatus" class="filter-select">
          <option value="">All Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="subscribed">Subscribed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <!-- Sessions summary pills -->
      <div v-if="data.sessions.length" class="session-pills">
        <div v-for="s in data.sessions" :key="s.id" class="session-pill">
          <span class="session-pill-key">{{ s.session_key }}</span>
          <span class="session-pill-meta">{{ formatDate(s.week_date) }}</span>
          <span :class="['session-pill-status', s.is_open ? 'open' : 'closed']">
            {{ s.is_open ? 'Open' : 'Closed' }}
          </span>
        </div>
      </div>

      <!-- Subscribers table -->
      <div v-if="!filteredBookings.length" class="empty-state">
        {{ data.bookings.length ? 'No results match your filters.' : 'No subscribers yet. Share your session links to start receiving bookings.' }}
      </div>
      <div v-else class="table-wrapper">
        <table class="subs-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Seat</th>
              <th>Session</th>
              <th>Date</th>
              <th>Amount (₦)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(b, idx) in filteredBookings" :key="b.id">
              <td class="subs-idx">{{ idx + 1 }}</td>
              <td><span class="subs-name">{{ b.user_name }}</span></td>
              <td class="subs-muted">{{ b.user_phone }}</td>
              <td class="subs-muted">{{ b.user_email || '—' }}</td>
              <td class="subs-muted">{{ b.seat_number }}</td>
              <td><span class="subs-session-key">{{ b.session_key }}</span></td>
              <td class="subs-muted">{{ formatDateTime(b.created_at) }}</td>
              <td class="subs-amount">{{ (b.amount || 0).toLocaleString('en-NG') }}</td>
              <td>
                <span :class="['subs-badge', statusClass(b.payment_status)]">
                  {{ b.payment_status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <p class="subs-count">Showing {{ filteredBookings.length }} of {{ data.bookings.length }} subscribers</p>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-admin", middleware: "event-admin" });

const adminData = ref<any>(null);
const data = ref<{ sessions: any[]; bookings: any[]; totals: { all: number; paid: number; pending: number; subscribed: number } }>({
  sessions: [],
  bookings: [],
  totals: { all: 0, paid: 0, pending: 0, subscribed: 0 },
});
const isLoading = ref(false);
const errorMsg = ref("");
const search = ref("");
const filterSession = ref("");
const filterStatus = ref("");

onMounted(() => {
  if (import.meta.client) {
    try {
      adminData.value = JSON.parse(localStorage.getItem("event_admin") || "null");
    } catch {}
    fetchData();
  }
});

const fetchData = async () => {
  if (!adminData.value?.id) return;
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const res = await $fetch<typeof data.value>(`/api/event/admin/subscribers?adminId=${adminData.value.id}`);
    data.value = res;
  } catch (e: any) {
    errorMsg.value = e?.data?.statusMessage || "Failed to load subscribers.";
  } finally {
    isLoading.value = false;
  }
};

const filteredBookings = computed(() => {
  let list = data.value.bookings;
  if (filterSession.value) list = list.filter((b) => b.session_key === filterSession.value);
  if (filterStatus.value) list = list.filter((b) => b.payment_status === filterStatus.value);
  if (search.value.trim()) {
    const q = search.value.trim().toLowerCase();
    list = list.filter(
      (b) =>
        b.user_name?.toLowerCase().includes(q) ||
        b.user_phone?.toLowerCase().includes(q) ||
        b.user_email?.toLowerCase().includes(q),
    );
  }
  return list;
});

const statusClass = (status: string) => {
  if (status === "paid") return "subs-badge--green";
  if (status === "subscribed") return "subs-badge--blue";
  if (status === "pending") return "subs-badge--yellow";
  return "subs-badge--red";
};

const formatDate = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });
};

const formatDateTime = (d: string) => {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};
</script>

<style scoped>
/* Reuse dashboard page shell */
.dashboard-page {
  padding: 32px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 12px;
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
  color: #6b7280;
  margin: 0;
}

.action-btn {
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.action-btn:hover:not(:disabled) { background: #ef9137; }
.action-btn:disabled { opacity: 0.6; cursor: not-allowed; }

/* Stat cards */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.stat-card {
  background: #fff;
  border: 1px solid rgba(17, 55, 104, 0.08);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(17, 55, 104, 0.05);
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-icon--blue   { background: #e8f0fb; color: #113768; }
.stat-icon--green  { background: #e8f8ee; color: #1a8c40; }
.stat-icon--orange { background: #fff4e6; color: #ef9137; }
.stat-icon--purple { background: #f0f0ff; color: #5c3dbf; }

.stat-label { font-size: 12px; color: #6b7280; margin: 0 0 4px; }
.stat-value { font-size: 22px; font-weight: 700; color: #113768; margin: 0; }

/* Filter bar */
.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.filter-input {
  flex: 1;
  min-width: 200px;
  padding: 9px 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}
.filter-input:focus { border-color: #113768; }

.filter-select {
  padding: 9px 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 13px;
  background: #fff;
  cursor: pointer;
  outline: none;
}
.filter-select:focus { border-color: #113768; }

/* Session pills */
.session-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.session-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  border: 1px solid rgba(17, 55, 104, 0.1);
  border-radius: 20px;
  padding: 6px 12px;
  font-size: 12px;
}

.session-pill-key {
  font-family: monospace;
  font-weight: 700;
  color: #113768;
  background: #eaf0ff;
  padding: 2px 7px;
  border-radius: 6px;
}

.session-pill-meta { color: #6b7280; }

.session-pill-status {
  font-weight: 700;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 20px;
}
.session-pill-status.open   { background: #e8f8ee; color: #1a8c40; }
.session-pill-status.closed { background: #f0f0f0; color: #777; }

/* Table */
.table-wrapper {
  overflow-x: auto;
  border-radius: 14px;
  border: 1px solid rgba(17, 55, 104, 0.08);
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.05);
}

.subs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  background: #fff;
}

.subs-table th {
  background: #f4f7fb;
  color: #113768;
  font-weight: 700;
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid rgba(17, 55, 104, 0.1);
  white-space: nowrap;
}

.subs-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f3f4f6;
  vertical-align: middle;
}

.subs-table tbody tr:last-child td { border-bottom: none; }
.subs-table tbody tr:hover { background: #fafbff; }

.subs-idx { color: #9ca3af; font-size: 12px; }
.subs-name { font-weight: 600; color: #1a2a40; }
.subs-muted { color: #6b7280; font-size: 12.5px; }
.subs-amount { font-weight: 600; color: #113768; }

.subs-session-key {
  background: #eaf0ff;
  color: #113768;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: monospace;
}

.subs-badge {
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: capitalize;
  white-space: nowrap;
}
.subs-badge--green  { background: #e8f8ee; color: #1a8c40; }
.subs-badge--blue   { background: #e8f0fb; color: #113768; }
.subs-badge--yellow { background: #fff8e6; color: #b07c00; }
.subs-badge--red    { background: #fff0f0; color: #cc2222; }

.subs-count {
  text-align: right;
  font-size: 12px;
  color: #9ca3af;
  padding: 10px 16px;
  margin: 0;
  background: #f9fafb;
  border-top: 1px solid #f3f4f6;
}

/* States */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 0;
  color: #6b7280;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  margin-bottom: 12px;
}

@keyframes spin { to { transform: rotate(360deg); } }

.error-banner {
  background: #fff0f0;
  color: #cc2222;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 14px 18px;
  font-size: 14px;
  margin-bottom: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #9ca3af;
  font-size: 14px;
  background: #fff;
  border-radius: 14px;
  border: 1px solid rgba(17, 55, 104, 0.08);
}

@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .dashboard-page { padding: 24px 20px; }
}

@media (max-width: 600px) {
  .stats-grid { grid-template-columns: 1fr 1fr; }
}
</style>
