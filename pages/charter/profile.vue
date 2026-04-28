<template>
  <div class="page-wrapper">
    <div class="profile-container">
      <!-- Profile View -->
      <div v-if="!isEditing">
        <header class="page-header">
          <button class="back-btn" @click="navigateTo('/')">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <h2 class="page-title">Profile</h2>
          <div class="header-spacer"></div>
        </header>

        <!-- User Info -->
        <div class="user-info-section">
          <div class="avatar">
            <span>{{ initials }}</span>
          </div>
          <h3 class="user-name">{{ userName }}</h3>
          <p class="user-email">{{ userEmail }}</p>
        </div>

        <!-- Menu Sections -->
        <div class="menu-section">
          <p class="menu-section-title">Personal</p>
          <button class="menu-item" @click="isEditing = true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span>Edit profile info</span>
            <svg
              class="chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <div class="menu-section">
          <p class="menu-section-title">Support & Info</p>
          <button class="menu-item" @click="navigateTo('/charter')">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                cx="12"
                cy="10"
                r="3"
                stroke="#113768"
                stroke-width="1.5"
              />
            </svg>
            <span>Services</span>
            <svg
              class="chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <button class="menu-item" @click="navigateTo('/faq')">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="#113768"
                stroke-width="1.5"
              />
              <path
                d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <line
                x1="12"
                y1="17"
                x2="12.01"
                y2="17"
                stroke="#113768"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <span>Help & Support</span>
            <svg
              class="chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <button class="menu-item" @click="navigateTo('/faq')">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <polyline
                points="14,2 14,8 20,8"
                stroke="#113768"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span>FAQs</span>
            <svg
              class="chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 6L15 12L9 18"
                stroke="#999"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <!-- Logout -->
        <div class="menu-section">
          <button class="menu-item logout-item" @click="handleLogout">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"
                stroke="#dc3545"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <polyline
                points="16,17 21,12 16,7"
                stroke="#dc3545"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <line
                x1="21"
                y1="12"
                x2="9"
                y2="12"
                stroke="#dc3545"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <!-- Edit Profile View -->
      <div v-else>
        <header class="page-header">
          <button class="back-btn" @click="isEditing = false">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <h2 class="page-title">Edit Profile</h2>
          <div class="header-spacer"></div>
        </header>

        <div class="edit-section">
          <!-- Avatar -->
          <div class="edit-avatar">
            <div class="avatar avatar-large">
              <span>{{ initials }}</span>
            </div>
          </div>

          <!-- Form -->
          <div class="edit-form">
            <div class="field">
              <label>First name</label>
              <input
                v-model="editForm.firstName"
                type="text"
                class="field-input"
                placeholder="First name"
              />
            </div>
            <div class="field">
              <label>Surname</label>
              <input
                v-model="editForm.surname"
                type="text"
                class="field-input"
                placeholder="Surname"
              />
            </div>
            <div class="field">
              <label>Email address</label>
              <input
                :value="userEmail"
                type="email"
                class="field-input field-disabled"
                disabled
              />
            </div>
            <div class="field">
              <label>Phone number</label>
              <input
                v-model="editForm.phone"
                type="tel"
                class="field-input"
                placeholder="Enter phone number"
              />
            </div>

            <p v-if="saveError" class="error-msg">{{ saveError }}</p>
            <p v-if="saveSuccess" class="success-msg">{{ saveSuccess }}</p>

            <button class="save-btn" @click="saveProfile" :disabled="isSaving">
              {{ isSaving ? "Saving..." : "Save Changes" }}
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom Nav -->
      <nav class="bottom-nav">
        <button class="nav-item" @click="navigateTo('/')">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Bookings</span>
        </button>
        <button class="nav-item active" @click="navigateTo('/charter/profile')">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });

const supabase = useSupabaseClient();
const isEditing = ref(false);
const isSaving = ref(false);
const saveError = ref("");
const saveSuccess = ref("");

const currentUser = ref(null);
const userName = ref("");
const userEmail = ref("");
const userPhone = ref("");

const editForm = reactive({
  firstName: "",
  surname: "",
  phone: "",
});

const initials = computed(() => {
  if (!userName.value) return "?";
  const parts = userName.value.trim().split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0][0]?.toUpperCase() || "?";
});

const loadUserData = (user) => {
  currentUser.value = user;
  userEmail.value = user.email || "";
  userName.value =
    user.user_metadata?.full_name || user.email?.split("@")[0] || "";
  userPhone.value = user.user_metadata?.phone || user.phone || "";

  const parts = userName.value.trim().split(" ");
  editForm.firstName = parts[0] || "";
  editForm.surname = parts.slice(1).join(" ") || "";
  editForm.phone = userPhone.value;
};

const saveProfile = async () => {
  saveError.value = "";
  saveSuccess.value = "";

  if (!editForm.firstName.trim()) {
    saveError.value = "First name is required";
    return;
  }

  isSaving.value = true;
  try {
    const fullName = [editForm.firstName.trim(), editForm.surname.trim()]
      .filter(Boolean)
      .join(" ");

    await $fetch("/api/profile", {
      method: "PUT",
      body: {
        user_id: currentUser.value.id,
        full_name: fullName,
        phone: editForm.phone.trim(),
      },
    });

    // Update local state
    userName.value = fullName;
    userPhone.value = editForm.phone.trim();
    saveSuccess.value = "Profile updated successfully";

    // Refresh session to pick up new metadata
    await supabase.auth.refreshSession();

    setTimeout(() => {
      saveSuccess.value = "";
      isEditing.value = false;
    }, 1500);
  } catch (error) {
    saveError.value =
      error.data?.statusMessage || error.message || "Failed to update profile";
  } finally {
    isSaving.value = false;
  }
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigateTo("/");
};

onMounted(async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (session?.user) {
    loadUserData(session.user);
  } else {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        loadUserData(session.user);
        subscription.unsubscribe();
      }
    });
    setTimeout(() => {
      if (!currentUser.value) {
        subscription.unsubscribe();
        navigateTo("/login");
      }
    }, 3000);
  }
});
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  background: #f5f5f5;
}

.profile-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 0 0 80px;
  background: #fff;
  min-height: 100vh;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  padding-top: 100px;
  background: #fff;
}

.back-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f5f5f5;
  color: #113768;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  color: #113768;
  margin: 0;
  flex: 1;
  text-align: center;
}

.header-spacer {
  width: 36px;
}

/* User Info */
.user-info-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 20px 32px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #113768;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

.avatar-large {
  width: 80px;
  height: 80px;
  font-size: 28px;
}

.user-name {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 4px;
}

.user-email {
  font-size: 13px;
  color: #888;
  margin: 0;
}

/* Menu */
.menu-section {
  padding: 0 20px;
  margin-bottom: 16px;
}

.menu-section-title {
  font-size: 12px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 8px;
  padding: 0 4px;
}

.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 4px;
  background: none;
  border: none;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  font-size: 15px;
  color: #333;
  text-align: left;
  transition: background 0.15s;
}

.menu-item:hover {
  background: #f9f9f9;
}

.menu-item .chevron {
  margin-left: auto;
}

.logout-item span {
  color: #dc3545;
}

/* Edit Profile */
.edit-section {
  padding: 20px;
}

.edit-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 32px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}

.field-input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  background: #fff;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
  font-family: "Lato", sans-serif;
}

.field-input:focus {
  border-color: #113768;
}

.field-disabled {
  background: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.error-msg {
  font-size: 13px;
  color: #dc3545;
  text-align: center;
  margin: 0;
}

.success-msg {
  font-size: 13px;
  color: #155724;
  text-align: center;
  margin: 0;
}

.save-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: #113768;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 8px;
  font-family: "Lato", sans-serif;
}

.save-btn:hover {
  background: #ef9137;
}
.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Bottom Nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 500px;
  background: #fff;
  border-top: 1px solid #eee;
  display: flex;
  padding: 8px 0;
  z-index: 100;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 8px 0;
  cursor: pointer;
  color: #999;
  font-size: 11px;
  transition: color 0.2s;
}

.nav-item.active {
  color: #113768;
}
</style>
