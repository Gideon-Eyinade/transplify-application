<template>
  <div class="admin-shell">
    <!-- Desktop Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar-open': mobileMenuOpen }">
      <div class="sidebar-header">
        <img
          src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
          alt="Transplify"
          class="sidebar-logo-img"
        />
        <div class="sidebar-logo-text">
          <span class="sidebar-logo-brand">Transplify</span>

          <!--
         <span class="sidebar-logo-sub">Trips</span>
         -->
        </div>
      </div>

      <nav class="sidebar-nav">
        <NuxtLink
          to="/event/admin/session"
          class="nav-item"
          :class="{ active: route.path === '/event/admin/session' }"
          @click="mobileMenuOpen = false"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="4"
              width="18"
              height="18"
              rx="2"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M16 2v4M8 2v4M3 10h18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <span>Trips</span>
        </NuxtLink>

        <NuxtLink
          to="/event/admin/bookings"
          class="nav-item"
          :class="{ active: route.path === '/event/admin/bookings' }"
          @click="mobileMenuOpen = false"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <rect
              x="9"
              y="3"
              width="6"
              height="4"
              rx="1"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M9 12h6M9 16h4"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <span>Bookings</span>
        </NuxtLink>

        <NuxtLink
          to="/event/admin/subscribers"
          class="nav-item"
          :class="{ active: route.path === '/event/admin/subscribers' }"
          @click="mobileMenuOpen = false"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle
              cx="9"
              cy="7"
              r="4"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <span>Subscribers</span>
        </NuxtLink>

        <NuxtLink
          to="/event/admin/dashboard"
          class="nav-item"
          :class="{ active: route.path === '/event/admin/dashboard' }"
          @click="mobileMenuOpen = false"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="7"
              height="7"
              rx="1"
              stroke="currentColor"
              stroke-width="2"
            />
            <rect
              x="14"
              y="3"
              width="7"
              height="7"
              rx="1"
              stroke="currentColor"
              stroke-width="2"
            />
            <rect
              x="3"
              y="14"
              width="7"
              height="7"
              rx="1"
              stroke="currentColor"
              stroke-width="2"
            />
            <rect
              x="14"
              y="14"
              width="7"
              height="7"
              rx="1"
              stroke="currentColor"
              stroke-width="2"
            />
          </svg>
          <span>Analytics</span>
        </NuxtLink>

        <NuxtLink
          to="/event/admin/wallet"
          class="nav-item"
          :class="{ active: route.path === '/event/admin/wallet' }"
          @click="mobileMenuOpen = false"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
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
          <span>Payments</span>
        </NuxtLink>
      </nav>

      <div class="sidebar-footer">
        <div class="admin-info">
          <div class="admin-avatar">{{ adminInitial }}</div>
          <div class="admin-details">
            <p class="admin-name">{{ adminData?.name || "Admin" }}</p>
            <p class="admin-email">{{ adminData?.email || "" }}</p>
          </div>
        </div>
        <button class="logout-btn" @click="handleLogout">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Logout
        </button>
      </div>
    </aside>

    <!-- Mobile Top Nav -->
    <header class="mobile-header">
      <div class="mobile-header-left">
        <button class="hamburger-btn" @click="mobileMenuOpen = !mobileMenuOpen">
          <svg
            v-if="!mobileMenuOpen"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12h18M3 6h18M3 18h18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
          <svg
            v-else
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
        <span class="mobile-logo"> Transplify </span>
      </div>
      <button class="mobile-logout-btn" @click="handleLogout">Logout</button>
    </header>

    <!-- Overlay for mobile -->
    <div
      v-if="mobileMenuOpen"
      class="overlay"
      @click="mobileMenuOpen = false"
    ></div>

    <!-- Main Content -->
    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const mobileMenuOpen = ref(false);

interface AdminData {
  id: string;
  name: string;
  email: string;
  bus_id: string;
  role: string;
}

const adminData = ref<AdminData | null>(null);

const adminInitial = computed(() => {
  return adminData.value?.name
    ? adminData.value.name.charAt(0).toUpperCase()
    : "A";
});

const handleLogout = () => {
  if (import.meta.client) {
    localStorage.removeItem("event_admin");
  }
  navigateTo("/event/admin/login");
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_admin");
    if (stored) {
      adminData.value = JSON.parse(stored);
    }
  } catch {
    adminData.value = null;
  }
});
</script>

<style scoped>
.admin-shell {
  display: flex;
  min-height: 100vh;
  background: #f4f6f9;
  font-family: "Lato", sans-serif;
}

/* ---- Sidebar ---- */
.sidebar {
  width: 240px;
  min-height: 100vh;
  background: #113768;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  transition: transform 0.28s ease;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 20px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-logo-img {
  width: 36px;
  height: 36px;
  object-fit: contain;
  flex-shrink: 0;
}

.sidebar-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.sidebar-logo-brand {
  font-family: "Lexend", sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.sidebar-logo-sub {
  font-family: "Lexend", sans-serif;
  font-size: 11px;
  font-weight: 500;
  color: #ef9137;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition:
    background 0.2s,
    color 0.2s;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-item.active {
  background: #ef9137;
  color: #fff;
}

.sidebar-footer {
  padding: 16px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.admin-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #ef9137;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
}

.admin-details {
  overflow: hidden;
}

.admin-name {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.admin-email {
  margin: 0;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.55);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

/* ---- Mobile Header ---- */
.mobile-header {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 300;
  height: 56px;
  background: #113768;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.mobile-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hamburger-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #fff;
  display: flex;
  align-items: center;
  padding: 4px;
}

.mobile-logo {
  font-family: "Lexend", sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

.mobile-logout-btn {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff;
  font-size: 12px;
  font-family: "Lato", sans-serif;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 150;
}

/* ---- Main Content ---- */
.main-content {
  margin-left: 240px;
  flex: 1;
  min-width: 0;
  padding: 32px;
}

/* ---- Responsive ---- */
@media screen and (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    top: 56px;
    min-height: calc(100vh - 56px);
  }

  .sidebar.sidebar-open {
    transform: translateX(0);
  }

  .mobile-header {
    display: flex;
  }

  .overlay {
    display: block;
  }

  .main-content {
    margin-left: 0;
    padding: 20px 16px;
    padding-top: calc(56px + 20px);
  }
}
</style>
