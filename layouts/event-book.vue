<template>
  <div class="member-shell">
    <!-- Top Navbar -->
    <header class="topnav">
      <div class="topnav-inner">
        <div class="topnav-left">
          <NuxtLink to="/event/book/dashboard" class="brand-link">
            <img
              src="https://res.cloudinary.com/dgdteyucq/image/upload/v1747854720/transplify/Transplify-favicon_swbmig.svg"
              alt="Transplify"
              class="brand-logo"
            />
            <div class="brand-text">
              <span class="brand-name">Transplify</span>
              <!--
              <span class="brand-sub">Trips</span>
              -->
            </div>
          </NuxtLink>
        </div>

        <nav class="topnav-links">
          <NuxtLink
            to="/event/book"
            class="nav-link"
            :class="{ active: route.path === '/event/book' }"
          >
            Book a Seat
          </NuxtLink>
          <NuxtLink
            to="/event/book/bookings"
            class="nav-link"
            :class="{ active: route.path === '/event/book/bookings' }"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17l2 2 4-4M4 7l2 2 4-4M14 6h7M14 12h7M14 18h7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            My Bookings
          </NuxtLink>

          <NuxtLink
            to="/event/book/wallet"
            class="nav-link"
            :class="{ active: route.path.startsWith('/event/book/wallet') }"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
            Wallet
          </NuxtLink>
          <NuxtLink
            to="/event/book/subscription"
            class="nav-link"
            :class="{
              active: route.path.startsWith('/event/book/subscription'),
            }"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
            Subscription
          </NuxtLink>

          <NuxtLink
            to="/event/book/dashboard"
            class="nav-link"
            :class="{ active: route.path === '/event/book/dashboard' }"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
            Analytics
          </NuxtLink>
        </nav>

        <div class="topnav-right">
          <!--
          <div v-if="memberData" class="member-info">
            <div class="member-avatar">{{ memberInitial }}</div>
            <span class="member-name">{{ memberData.name }}</span>
          </div>
            -->
          <button class="logout-btn" @click="handleLogout">Logout</button>

          <button
            class="hamburger-btn"
            @click="menuOpen = !menuOpen"
            aria-label="Menu"
          >
            <svg
              v-if="!menuOpen"
              width="33"
              height="33"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M3 12h18M3 6h18M3 18h18"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Dropdown Menu -->
    <div v-if="menuOpen" class="mobile-menu" @click="menuOpen = false">
      <div class="mobile-menu-inner" @click.stop>
        <NuxtLink
          to="/event/book"
          class="mobile-nav-link"
          :class="{ active: route.path === '/event/book' }"
          @click="menuOpen = false"
          >Book a Seat</NuxtLink
        >
        <NuxtLink
          to="/event/book/bookings"
          class="mobile-nav-link"
          :class="{ active: route.path === '/event/book/bookings' }"
          @click="menuOpen = false"
        >
          My Bookings
        </NuxtLink>

        <NuxtLink
          to="/event/book/wallet"
          class="mobile-nav-link"
          :class="{ active: route.path.startsWith('/event/book/wallet') }"
          @click="menuOpen = false"
          >Wallet</NuxtLink
        >
        <NuxtLink
          to="/event/book/subscription"
          class="mobile-nav-link"
          :class="{ active: route.path.startsWith('/event/book/subscription') }"
          @click="menuOpen = false"
          >Subscription</NuxtLink
        >
        <NuxtLink
          to="/event/book/dashboard"
          class="mobile-nav-link"
          :class="{ active: route.path === '/event/book/dashboard' }"
          @click="menuOpen = false"
          >Analytics</NuxtLink
        >
        <hr class="mobile-divider" />
        <div v-if="memberData" class="mobile-member">
          <div class="member-avatar small">{{ memberInitial }}</div>
          <span>{{ memberData.name }}</span>
        </div>

        <button class="mobile-logout-btn" @click="handleLogout">Logout</button>
      </div>
    </div>

    <!-- Page Content -->
    <main class="main-content">
      <slot />
    </main>

    <!-- Booking Chat Assistant -->
    <BookingChat />
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const menuOpen = ref(false);
const { track, reset } = useMixpanel();

interface MemberData {
  id: string;
  name: string;
  email: string;
  phone: string;
}

const memberData = ref<MemberData | null>(null);

const memberInitial = computed(() =>
  memberData.value?.name ? memberData.value.name.charAt(0).toUpperCase() : "M",
);

const handleLogout = () => {
  track("Logout");
  reset();
  if (import.meta.client) {
    localStorage.removeItem("event_member");
  }
  navigateTo("/event/book/login");
};

onMounted(() => {
  try {
    const stored = localStorage.getItem("event_member");
    if (stored) memberData.value = JSON.parse(stored);
  } catch {
    memberData.value = null;
  }
});
</script>

<style scoped>
.member-shell {
  min-height: 100vh;
  background: #f4f6f9;
  font-family: "Lato", sans-serif;
}

/* ---- Top Navbar ---- */
.topnav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  background: #113768;
  height: 60px;
  box-shadow: 0 2px 10px rgba(17, 55, 104, 0.2);
}

.topnav-inner {
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.hamburger-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #fff;
  padding: 4px;
  flex-shrink: 0;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.brand-logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-name {
  font-family: "Lexend", sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

.brand-sub {
  font-family: "Lexend", sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: #ef9137;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.topnav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition:
    background 0.2s,
    color 0.2s;
  white-space: nowrap;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-link.active {
  background: #ef9137;
  color: #fff;
}

.topnav-right {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.member-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.member-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #ef9137;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 13px;
  flex-shrink: 0;
}

.member-avatar.small {
  width: 28px;
  height: 28px;
  font-size: 12px;
}

.member-name {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  white-space: nowrap;
}

.logout-btn {
  padding: 7px 14px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
  white-space: nowrap;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

/* ---- Mobile Menu ---- */
.mobile-menu {
  position: fixed;
  inset: 0;
  top: 60px;
  background: rgba(0, 0, 0, 0.4);
  z-index: 150;
}

.mobile-menu-inner {
  background: #fff;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 280px;
  min-height: calc(100vh - 60px);
}

.mobile-nav-link {
  display: block;
  padding: 12px 16px;
  border-radius: 8px;
  color: #444;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s;
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background: #f0f4ff;
  color: #113768;
}

.mobile-nav-link.active {
  color: #ef9137;
  font-weight: 700;
}

.mobile-divider {
  border: none;
  border-top: 1px solid #f0f0f0;
  margin: 8px 0;
}

.mobile-member {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 13px;
  color: #555;
}

.mobile-logout-btn {
  margin-top: 4px;
  padding: 10px 16px;
  background: #fff0f0;
  border: none;
  border-radius: 8px;
  color: #cc2222;
  font-size: 13px;
  font-weight: 600;
  font-family: "Lato", sans-serif;
  cursor: pointer;
  text-align: left;
}

/* ---- Main Content ---- */
.main-content {
  padding-top: 60px;
  min-height: 100vh;
}

/* ---- Responsive ---- */
@media screen and (max-width: 768px) {
  .hamburger-btn {
    display: flex;
  }

  .topnav-links {
    display: none;
  }

  .member-name {
    display: none;
  }

  .topnav-inner {
    padding: 0 16px;
  }

  .logout-btn {
    display: none;
  }
}
</style>
