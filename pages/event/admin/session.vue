<template>
  <div class="session-page">
    <div class="page-header">
      <h1 class="page-title">Trips Management</h1>
      <p class="page-subtitle">Create and manage booking sessions</p>
    </div>

    <div v-if="toast.show" class="toast" :class="`toast-${toast.type}`">
      {{ toast.message }}
    </div>

    <div class="page-layout">
      <!-- Left: Create Form -->
      <div class="card create-card">
        <h2 class="card-title">Create New Event</h2>

        <div class="form-group">
          <label class="form-label">Bus Name</label>
          <input
            v-model="form.bus_name"
            type="text"
            class="form-input"
            placeholder="Bus A, Main Bus, Youth Bus"
          />
          <p class="form-hint">Enter a name for the bus this event is for</p>
        </div>

        <div class="form-group">
          <label class="form-label">Trip Dates</label>
          <div v-for="(date, idx) in form.week_dates" :key="idx" class="date-row">
            <input
              v-model="form.week_dates[idx]"
              type="date"
              class="form-input date-input"
              :min="todayDate"
            />
            <button
              v-if="form.week_dates.length > 1"
              type="button"
              class="remove-date-btn"
              @click="form.week_dates.splice(idx, 1)"
            >&times;</button>
          </div>
          <button type="button" class="add-date-btn" @click="form.week_dates.push('')">
            + Add Another Date
          </button>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Seats Available</label>
            <input
              v-model.number="form.seats_available"
              type="number"
              class="form-input"
              min="1"
              max="100"
              placeholder="e.g. 14"
            />
          </div>
          <div class="form-group">
            <label class="form-label">Amount Per Seat (₦)</label>
            <input
              v-model.number="form.amount_per_seat"
              type="number"
              class="form-input"
              min="0"
              placeholder="e.g. 2500"
            />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Pickup Location(s) <span class="label-required">*</span></label>
          <div v-for="(loc, idx) in form.pickup_locations" :key="'pu'+idx" class="date-row">
            <input
              v-model="form.pickup_locations[idx]"
              type="text"
              class="form-input date-input"
              :placeholder="idx === 0 ? 'e.g. Ojota Bus Stop, Lagos' : 'e.g. Mile 2 Bus Stop'"
            />
            <button
              v-if="form.pickup_locations.length > 1"
              type="button"
              class="remove-date-btn"
              @click="form.pickup_locations.splice(idx, 1)"
            >&times;</button>
          </div>
          <button type="button" class="add-date-btn" @click="form.pickup_locations.push('')">
            + Add Another Pickup
          </button>
        </div>

        <div class="form-group">
          <label class="form-label">Dropoff Location(s) <span class="label-required">*</span></label>
          <div v-for="(loc, idx) in form.dropoff_locations" :key="'do'+idx" class="date-row">
            <input
              v-model="form.dropoff_locations[idx]"
              type="text"
              class="form-input date-input"
              :placeholder="idx === 0 ? 'e.g. Pabod Breweries, PH' : 'e.g. GRA Junction, PH'"
            />
            <button
              v-if="form.dropoff_locations.length > 1"
              type="button"
              class="remove-date-btn"
              @click="form.dropoff_locations.splice(idx, 1)"
            >&times;</button>
          </div>
          <button type="button" class="add-date-btn" @click="form.dropoff_locations.push('')">
            + Add Another Dropoff
          </button>
        </div>

        <p v-if="createError" class="error-msg">{{ createError }}</p>

        <button class="primary-btn" @click="createSession" :disabled="isCreating">
          {{ isCreating ? "Generating..." : "Generate Event" }}
        </button>

        <div v-if="generatedKey" class="key-box">
          <p class="key-label">Your Trip Key</p>
          <div class="key-display">
            <span class="key-text">{{ generatedKey }}</span>
            <button class="copy-btn" @click="copyKey(generatedKey)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" stroke-width="2"/>
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              {{ copiedKey === generatedKey ? "Copied!" : "Copy Key" }}
            </button>
          </div>
          <p class="key-hint">Share this key with attendees to book seats.</p>
        </div>
      </div>

      <!-- Right: All Sessions -->
      <div class="sessions-list-col">
        <div class="sessions-list-header">
          <h2 class="card-title" style="margin:0">All Events</h2>
          <button class="refresh-btn" @click="loadCurrentSession" :disabled="isLoadingSession">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M1 4v6h6M23 20v-6h-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Refresh
          </button>
        </div>

        <div v-if="isLoadingSession" class="loading-inline">
          <div class="spinner-sm"></div>
          Loading sessions...
        </div>

        <div v-else-if="!sessions.length" class="no-session">
          <p>No events found.</p>
          <p class="no-session-hint">Create one using the form on the left.</p>
        </div>

        <div v-else class="sessions-list">
          <div
            v-for="session in sessions"
            :key="session.id"
            class="session-card"
            :class="{ 'session-card-open': session.is_open }"
          >
            <!-- View mode -->
            <template v-if="editingId !== session.id">
              <div class="session-card-top">
                <div class="session-key-row">
                  <span class="session-key-value">{{ session.session_key }}</span>
                  <button class="copy-btn-sm" @click="copyKey(session.session_key)">
                    {{ copiedKey === session.session_key ? "✓" : "Copy" }}
                  </button>
                  <span class="status-badge" :class="session.is_open ? 'status-open' : 'status-closed'">
                    {{ session.is_open ? "Open" : "Closed" }}
                  </span>
                </div>
              </div>

              <div class="session-meta">
                <div class="meta-item">
                  <span class="meta-label">Date(s)</span>
                  <span class="meta-value">{{ formatDates(session.week_date) }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Seats Booked</span>
                  <span class="meta-value">{{ session.booked_seats_count }} / {{ session.seats_available }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Revenue</span>
                  <span class="meta-value">{{ formatCurrency(session.total_revenue) }}</span>
                </div>
              </div>

              <div v-if="session.pickup_location || session.dropoff_location" class="session-locations">
                <div v-if="session.pickup_location" class="location-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" class="location-icon">
                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <span class="location-label">From:</span>
                  <span class="location-value">{{ session.pickup_location }}</span>
                </div>
                <div v-if="session.dropoff_location" class="location-item">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" class="location-icon location-icon-drop">
                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <span class="location-label">To:</span>
                  <span class="location-value">{{ session.dropoff_location }}</span>
                </div>
              </div>

              <div class="session-card-actions">
                <button
                  class="toggle-btn"
                  :class="session.is_open ? 'toggle-close' : 'toggle-open'"
                  @click="toggleSession(session)"
                  :disabled="isToggling === session.id"
                >
                  {{ isToggling === session.id ? "Updating..." : session.is_open ? "Close" : "Open" }}
                </button>
                <button class="edit-btn" @click="startEdit(session)">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  Edit
                </button>
                <button class="export-btn" @click="exportCSV(session)" :disabled="isExporting === session.id">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  {{ isExporting === session.id ? "..." : "CSV" }}
                </button>
              </div>
            </template>

            <!-- Edit mode -->
            <template v-else>
              <p class="edit-mode-label">Editing {{ session.session_key }}</p>
              <div class="form-group">
                <label class="form-label">Seats Available</label>
                <input v-model.number="editForm.seats_available" type="number" class="form-input" min="1" max="100" />
              </div>
              <div class="form-group">
                <label class="form-label">Trip Dates</label>
                <div v-for="(date, idx) in editForm.week_dates" :key="idx" class="date-row">
                  <input
                    v-model="editForm.week_dates[idx]"
                    type="date"
                    class="form-input date-input"
                    :min="todayDate"
                  />
                  <button
                    v-if="editForm.week_dates.length > 1"
                    type="button"
                    class="remove-date-btn"
                    @click="editForm.week_dates.splice(idx, 1)"
                  >&times;</button>
                </div>
                <button type="button" class="add-date-btn" @click="editForm.week_dates.push('')">
                  + Add Date
                </button>
              </div>
              <div class="form-group">
                <label class="form-label">Pickup Location(s) <span class="label-required">*</span></label>
                <div v-for="(loc, idx) in editForm.pickup_locations" :key="'epu'+idx" class="date-row">
                  <input
                    v-model="editForm.pickup_locations[idx]"
                    type="text"
                    class="form-input date-input"
                    placeholder="Ojota Bus Stop"
                  />
                  <button
                    v-if="editForm.pickup_locations.length > 1"
                    type="button"
                    class="remove-date-btn"
                    @click="editForm.pickup_locations.splice(idx, 1)"
                  >&times;</button>
                </div>
                <button type="button" class="add-date-btn" @click="editForm.pickup_locations.push('')">
                  + Add Pickup
                </button>
              </div>
              <div class="form-group">
                <label class="form-label">Dropoff Location(s) <span class="label-required">*</span></label>
                <div v-for="(loc, idx) in editForm.dropoff_locations" :key="'edo'+idx" class="date-row">
                  <input
                    v-model="editForm.dropoff_locations[idx]"
                    type="text"
                    class="form-input date-input"
                    placeholder="e.g. Pabod Breweries, PH"
                  />
                  <button
                    v-if="editForm.dropoff_locations.length > 1"
                    type="button"
                    class="remove-date-btn"
                    @click="editForm.dropoff_locations.splice(idx, 1)"
                  >&times;</button>
                </div>
                <button type="button" class="add-date-btn" @click="editForm.dropoff_locations.push('')">
                  + Add Dropoff
                </button>
              </div>
              <p v-if="editError" class="error-msg">{{ editError }}</p>
              <div class="edit-actions">
                <button class="primary-btn save-btn" @click="saveEdit(session)" :disabled="isSaving">
                  {{ isSaving ? "Saving..." : "Save" }}
                </button>
                <button class="back-btn" @click="cancelEdit">Cancel</button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "event-admin", middleware: "event-admin" });

interface AdminData {
  id: string;
  name: string;
  email: string;
  bus_id: string;
  role: string;
}

interface EventSession {
  id: string;
  session_key: string;
  week_date: string;
  seats_available: number;
  booked_seats_count: number;
  total_revenue: number;
  is_open: boolean;
  pickup_location?: string | null;
  dropoff_location?: string | null;
}

const adminData = ref<AdminData | null>(null);
const generatedKey = ref("");
const copiedKey = ref("");
const createError = ref("");
const isCreating = ref(false);
const isLoadingSession = ref(false);
const isToggling = ref<string | null>(null);
const isExporting = ref<string | null>(null);
const isSaving = ref(false);
const editingId = ref<string | null>(null);
const editError = ref("");
const sessions = ref<EventSession[]>([]);

const toast = reactive({ show: false, message: "", type: "success" });

const form = reactive({
  bus_name: "",
  week_dates: [""],
  seats_available: 14,
  amount_per_seat: 0,
  pickup_locations: [""],
  dropoff_locations: [""],
});

const editForm = reactive({
  seats_available: 14,
  week_dates: [""],
  pickup_locations: [""],
  dropoff_locations: [""],
});

const todayDate = computed(() => new Date().toISOString().split("T")[0]);

const showToast = (message: string, type: "success" | "error" = "success") => {
  toast.message = message;
  toast.type = type;
  toast.show = true;
  setTimeout(() => { toast.show = false; }, 3500);
};

const formatDate = (dateStr: string) => {
  if (!dateStr) return "—";
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-NG", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatDates = (weekDate: string) => {
  if (!weekDate) return "—";
  return weekDate.split(",").map((d) => formatDate(d.trim())).join(" · ");
};

const formatCurrency = (amount: number) => "₦" + (amount || 0).toLocaleString("en-NG");

const copyKey = async (key: string) => {
  try {
    await navigator.clipboard.writeText(key);
    copiedKey.value = key;
    showToast(`Key ${key} copied to clipboard!`);
    setTimeout(() => { copiedKey.value = ""; }, 2000);
  } catch {
    showToast("Could not copy key. Please copy manually.", "error");
  }
};

const createSession = async () => {
  createError.value = "";
  if (!form.bus_name.trim()) {
    createError.value = "Please enter a bus name.";
    return;
  }
  const validDates = form.week_dates.filter((d) => d.trim());
  if (!validDates.length) {
    createError.value = "Please select at least one trip date.";
    return;
  }
  if (!form.seats_available || form.seats_available < 1) {
    createError.value = "Seats must be at least 1.";
    return;
  }
  if (!form.amount_per_seat || form.amount_per_seat < 1) {
    createError.value = "Please enter the amount per seat.";
    return;
  }
  const validPickups = form.pickup_locations.filter((l) => l.trim());
  if (!validPickups.length) {
    createError.value = "At least one pickup location is required.";
    return;
  }
  const validDropoffs = form.dropoff_locations.filter((l) => l.trim());
  if (!validDropoffs.length) {
    createError.value = "At least one dropoff location is required.";
    return;
  }

  isCreating.value = true;
  try {
    const data: any = await $fetch("/api/event/admin/session/create", {
      method: "POST",
      body: {
        adminId: adminData.value?.id,
        bus_name: form.bus_name.trim(),
        week_date: validDates.join(","),
        seats_available: form.seats_available,
        amount_per_seat: form.amount_per_seat,
        pickup_location: validPickups.join(","),
        dropoff_location: validDropoffs.join(","),
      },
    });
    generatedKey.value = data.session_key;
    if (data.bus_id && adminData.value) {
      adminData.value.bus_id = data.bus_id;
      localStorage.setItem("event_admin", JSON.stringify(adminData.value));
    }
    showToast("Event created successfully!");
    loadCurrentSession();
  } catch (err: any) {
    createError.value = err?.data?.statusMessage || err?.message || "Failed to create session.";
  } finally {
    isCreating.value = false;
  }
};

const loadCurrentSession = async () => {
  if (!adminData.value?.id) return;
  isLoadingSession.value = true;
  try {
    const data: any = await $fetch(
      `/api/event/admin/session/current?adminId=${adminData.value.id}`
    );
    sessions.value = Array.isArray(data) ? data : [];
  } catch {
    sessions.value = [];
  } finally {
    isLoadingSession.value = false;
  }
};

const toggleSession = async (session: EventSession) => {
  isToggling.value = session.id;
  const newState = !session.is_open;
  try {
    await $fetch("/api/event/admin/session/toggle", {
      method: "POST",
      body: {
        adminId: adminData.value?.id,
        session_id: session.id,
        is_open: newState,
      },
    });
    session.is_open = newState;
    showToast(`Bookings ${newState ? "opened" : "closed"}.`);
  } catch (err: any) {
    showToast(err?.data?.statusMessage || "Failed to toggle session.", "error");
  } finally {
    isToggling.value = null;
  }
};

const startEdit = (session: EventSession) => {
  editForm.seats_available = session.seats_available;
  editForm.week_dates = session.week_date
    ? session.week_date.split(",").map((d) => d.trim())
    : [""];
  editForm.pickup_locations = session.pickup_location
    ? session.pickup_location.split(",").map((l) => l.trim())
    : [""];
  editForm.dropoff_locations = session.dropoff_location
    ? session.dropoff_location.split(",").map((l) => l.trim())
    : [""];
  editError.value = "";
  editingId.value = session.id;
};

const cancelEdit = () => {
  editingId.value = null;
  editError.value = "";
};

const saveEdit = async (session: EventSession) => {
  editError.value = "";
  const validDates = editForm.week_dates.filter((d) => d.trim());
  if (!validDates.length) {
    editError.value = "Please select at least one date.";
    return;
  }
  if (!editForm.seats_available || editForm.seats_available < 1) {
    editError.value = "Seats must be at least 1.";
    return;
  }
  const validPickups = editForm.pickup_locations.filter((l) => l.trim());
  if (!validPickups.length) {
    editError.value = "At least one pickup location is required.";
    return;
  }
  const validDropoffs = editForm.dropoff_locations.filter((l) => l.trim());
  if (!validDropoffs.length) {
    editError.value = "At least one dropoff location is required.";
    return;
  }
  isSaving.value = true;
  try {
    await $fetch("/api/event/admin/session/update", {
      method: "POST",
      body: {
        adminId: adminData.value?.id,
        session_id: session.id,
        seats_available: editForm.seats_available,
        week_date: validDates.join(","),
        pickup_location: validPickups.join(","),
        dropoff_location: validDropoffs.join(","),
      },
    });
    session.seats_available = editForm.seats_available;
    session.week_date = validDates.join(",");
    session.pickup_location = validPickups.join(",") || null;
    session.dropoff_location = validDropoffs.join(",") || null;
    editingId.value = null;
    showToast("Session updated successfully!");
  } catch (err: any) {
    editError.value = err?.data?.statusMessage || "Failed to update session.";
  } finally {
    isSaving.value = false;
  }
};

const exportCSV = async (session: EventSession) => {
  isExporting.value = session.id;
  try {
    const res = await fetch(
      `/api/event/admin/export?adminId=${adminData.value?.id}&session_id=${session.id}`
    );
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.statusMessage || `Export failed (${res.status})`);
    }
    const text = await res.text();
    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${session.session_key}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err: any) {
    showToast(err?.message || "Export failed.", "error");
  } finally {
    isExporting.value = null;
  }
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) {
      adminData.value = JSON.parse(stored);
      loadCurrentSession();
    }
  } catch {}
});
</script>

<style scoped>
.session-page { font-family: "Lato", sans-serif; }

.page-header { margin-bottom: 28px; }
.page-title {
  font-family: "Lexend", sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #113768;
  margin: 0 0 4px;
}
.page-subtitle { font-size: 14px; color: #777; margin: 0; }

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
.toast-success { background: #e8f8ee; color: #1a8c40; border: 1px solid #b2dfc0; }
.toast-error { background: #fff0f0; color: #cc2222; border: 1px solid #fcc; }
@keyframes slideIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Layout */
.page-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: start;
}

.card {
  background: #fff;
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(17, 55, 104, 0.07);
}

.card-title {
  font-family: "Lexend", sans-serif;
  font-size: 17px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 20px;
}

/* Sessions list column */
.sessions-list-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sessions-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.refresh-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px solid #ddd;
  color: #666;
  font-size: 12px;
  font-family: "Lato", sans-serif;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.2s;
}
.refresh-btn:hover:not(:disabled) { border-color: #113768; color: #113768; }

.sessions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.session-card {
  background: #fff;
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
  border-left: 4px solid #dde2ea;
  transition: border-color 0.2s;
}
.session-card-open { border-left-color: #1a8c40; }

.session-card-top { margin-bottom: 12px; }

.session-key-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.session-key-value {
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  letter-spacing: 2px;
}

.status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
}
.status-open { background: #e8f8ee; color: #1a8c40; }
.status-closed { background: #f0f0f0; color: #888; }

.session-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}
.meta-item {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 8px 12px;
}
.meta-label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  margin-bottom: 3px;
}
.meta-value { font-size: 13px; font-weight: 600; color: #222; }

.session-card-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.toggle-btn {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  transition: opacity 0.2s;
}
.toggle-btn:disabled { opacity: 0.65; cursor: not-allowed; }
.toggle-open { background: #e8f8ee; color: #1a8c40; }
.toggle-close { background: #fff0f0; color: #cc2222; }

.edit-btn, .export-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 14px;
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
.edit-btn:hover, .export-btn:hover:not(:disabled) { border-color: #113768; }
.export-btn:disabled { opacity: 0.65; cursor: not-allowed; }

/* Edit mode inside card */
.edit-mode-label {
  font-size: 12px;
  font-weight: 700;
  color: #ef9137;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0 0 14px;
}
.edit-actions { display: flex; gap: 8px; }
.save-btn { flex: 1; }
.back-btn {
  padding: 11px 16px;
  background: #f4f6f9;
  color: #555;
  border: 1.5px solid #dde2ea;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
}
.back-btn:hover { border-color: #113768; }

/* Form */
.form-group { margin-bottom: 16px; }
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
  padding: 12px 14px;
  border: 1.5px solid #ddd;
  border-radius: 10px;
  font-size: 14px;
  color: #333;
  font-family: "Lato", sans-serif;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.form-input:focus { border-color: #113768; }
.form-hint { font-size: 11px; color: #aaa; margin: 4px 0 0; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.date-row { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.date-input { flex: 1; margin-bottom: 0; }
.remove-date-btn {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  background: #fff0f0;
  border: 1px solid #fcc;
  color: #cc2222;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.remove-date-btn:hover { background: #fcc; }
.add-date-btn {
  background: none;
  border: 1.5px dashed #ccc;
  color: #888;
  font-size: 13px;
  font-family: "Lato", sans-serif;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  width: 100%;
  transition: border-color 0.2s, color 0.2s;
  margin-top: 4px;
}
.add-date-btn:hover { border-color: #113768; color: #113768; }

.error-msg {
  font-size: 13px;
  color: #dc3545;
  margin: 0 0 12px;
  padding: 8px 12px;
  background: #fff5f5;
  border-radius: 8px;
}

.primary-btn {
  width: 100%;
  padding: 13px;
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
.primary-btn:hover:not(:disabled) { background: #ef9137; }
.primary-btn:disabled { opacity: 0.65; cursor: not-allowed; }

.key-box {
  margin-top: 20px;
  background: #fdf9f3;
  border: 2px solid #ef9137;
  border-radius: 12px;
  padding: 18px;
}
.key-label {
  font-size: 11px;
  font-weight: 700;
  color: #ef9137;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 10px;
}
.key-display { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.key-text {
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #113768;
  letter-spacing: 2px;
  word-break: break-all;
}
.copy-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;
}
.copy-btn:hover { background: #ef9137; }
.key-hint { font-size: 12px; color: #888; margin: 10px 0 0; }

.copy-btn-sm {
  padding: 4px 10px;
  background: #113768;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 11px;
  cursor: pointer;
  font-family: "Lato", sans-serif;
  transition: background 0.2s;
}
.copy-btn-sm:hover { background: #ef9137; }

.loading-inline {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #888;
  font-size: 14px;
  padding: 24px 0;
}
.spinner-sm {
  width: 20px;
  height: 20px;
  border: 2px solid #e0e0e0;
  border-top-color: #113768;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }

.no-session {
  background: #fff;
  border-radius: 12px;
  text-align: center;
  padding: 40px 20px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.07);
}
.no-session p { margin: 0 0 6px; font-size: 15px; font-weight: 600; color: #888; }
.no-session-hint { font-size: 13px; color: #bbb; }

.session-locations {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 14px;
  padding: 10px 12px;
  background: #f9f9f9;
  border-radius: 8px;
}
.location-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #555;
}
.location-icon { color: #1a8c40; flex-shrink: 0; }
.location-icon-drop { color: #cc2222; }
.location-label { font-weight: 700; color: #888; flex-shrink: 0; }
.location-value { color: #333; }
.label-optional { font-weight: 400; font-size: 10px; color: #bbb; text-transform: none; letter-spacing: 0; }
.label-required { font-weight: 700; font-size: 11px; color: #dc3545; text-transform: none; letter-spacing: 0; }

@media screen and (max-width: 900px) {
  .page-layout { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .session-meta { grid-template-columns: 1fr 1fr; }
}
</style>
