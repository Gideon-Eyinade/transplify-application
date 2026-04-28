<template>
  <div class="dashboard-container">
    <div class="mobile-view--navbar">
      <div class="hamburger-menu" @click="toggleHamburgerMenu">
        <NuxtLink to="/">
          <img
            src="~/assets/logos/Transplify-logo.png"
            alt="Company logo"
            style="height: 60px; width: 60px; object-fit: contain"
          />
        </NuxtLink>

        <img
          src="~/assets/icons/general/hamburger-menu.svg"
          style="width: 30px; height: 30px"
          v-if="!isDisplayingMenu"
        />
        <img
          src="~/assets/icons/general/cancel-icon.svg"
          style="width: 20px; height: 20px"
          v-if="isDisplayingMenu"
        />
      </div>

      <nav
        class="hamburger-routes"
        v-if="isDisplayingMenu"
        aria-label="Mobile navigation"
      >
        <!-- Primary nav links -->
        <div class="mobile-nav-links">
          <button class="mobile-nav-item" @click="goTo('/trips')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
            Trips
          </button>
          <button
            class="mobile-nav-item"
            @click="scrollToHomeSection('charter')"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                cx="5.5"
                cy="18.5"
                r="2.5"
                stroke="currentColor"
                stroke-width="2"
              />
              <circle
                cx="18.5"
                cy="18.5"
                r="2.5"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
            Charter
          </button>
          <button
            class="mobile-nav-item"
            @click="scrollToHomeSection('freightflow')"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM12 7V3M8 7V5M16 7V5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            FreightFlow
          </button>
        </div>

        <!-- Divider -->
        <div class="mobile-divider"></div>

        <!-- Primary CTA -->
        <a
          class="mobile-book-btn"
          style="cursor: pointer"
          @click="goTo('/event/book/register')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M17 11h6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Register
        </a>

        <!-- Footer actions -->
        <div class="mobile-footer-actions">
          <button v-if="user" class="mobile-logout-btn" @click="handleLogout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
          <button v-else class="mobile-login-btn" @click="handleLogin">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Login
          </button>
        </div>
      </nav>
    </div>

    <div
      class="dashboard-desktop_view"
      :class="{ 'hide-slot': isDisplayingMenu }"
    >
      <div class="dashboard-container--navbar">
        <Navbar />
      </div>
      <div class="dashboard-container--main">
        <slot />
        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient();
const user = useSupabaseUser();
const route = useRoute();
const isDriverRoute = computed(() => route.path.startsWith("/driver"));

const isDisplayingMenu = ref(false);
const toggleHamburgerMenu = () => {
  isDisplayingMenu.value = !isDisplayingMenu.value;
};
const goTo = (path: string) => {
  isDisplayingMenu.value = false;
  navigateTo(path);
};
const scrollToHomeSection = async (id: string) => {
  isDisplayingMenu.value = false;
  const route = useRoute();
  if (route.path !== "/") {
    await navigateTo("/");
    await nextTick();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
};
const showMyBookings = () => {
  isDisplayingMenu.value = false;
  navigateTo("/charter/my-bookings");
};
const handleLogin = () => {
  isDisplayingMenu.value = false;
  navigateTo("/event/book/login");
};
const handleLogout = async () => {
  await supabase.auth.signOut();
  isDisplayingMenu.value = false;
  navigateTo("/");
};
</script>

<style scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.dashboard-desktop_view {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.dasboard-container--navbar {
  width: 100%;
  background: #ffff;
  color: black;

  /* z-index: 100;  */
}

.dashboard-container--main {
  width: 100%;
}

.nav-button {
  color: #000;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0.01em;
  cursor: pointer;
  font-family: "Lato", sans-serif;
}

.nav-button-active {
  border-bottom: 3px solid #000;
  transition: 0.2s ease-in-out;
}

.mobile-view--navbar {
  display: none;
}

.hamburger-routes {
  display: none;
}

@media screen and (max-width: 1200px) {
  .btn {
    background: #113768;
    color: #fff;
    padding: 12px 21px;
    border-radius: 6px;
    text-decoration: none;
    transition: 0.3s ease-in-out;
    font-weight: 400;
    font-size: 12px;
    font-family: "Lato", sans-serif;
  }

  .btn:hover {
    background-color: #ef9137;
    color: white;
  }

  .btn-round {
    border-radius: 32px !important;
  }

  .btn-outline {
    background: transparent !important;
    color: #113768 !important;
    border: 2px solid #113768;
    border-radius: 32px;
    padding: 10px 19px;
  }

  .hide-slot {
    visibility: hidden;
  }

  .dashboard-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 0rem;
  }

  .navbar-container {
    display: flex;
    flex-direction: column;
    padding: 16px 12px;
  }

  .navs {
    width: 100%;
    display: none;
  }

  .nav-right {
    display: none;
  }

  .dashboard-container--main {
    width: 100%;
  }

  .dashboard-container--navbar {
    display: none;
    background-color: #fdf9f3;
  }

  .mobile-view--navbar {
    width: 100%;
    display: flex;
    flex-direction: column;
    background-color: #ffffff;
    box-shadow: 0 2px 16px rgba(17, 55, 104, 0.1);
    z-index: 1000;
    position: fixed;
  }

  .hamburger-menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 16px;
    height: 60px;
    width: 100%;
    border-bottom: 1px solid #f0f0f0;
  }

  /* Slide-down nav panel */
  .hamburger-routes {
    display: flex;
    flex-direction: column;
    width: 100%;
    background: #fff;
    padding: 12px 0 20px;
    max-height: calc(100vh - 60px);
    overflow-y: auto;
  }

  /* Nav link rows */
  .mobile-nav-links {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 4px 12px;
  }

  .mobile-nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 13px 14px;
    background: transparent;
    border: none;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 600;
    font-family: "Lato", sans-serif;
    color: #333;
    cursor: pointer;
    text-align: left;
    transition:
      background 0.15s,
      color 0.15s;
    min-height: 48px; /* WCAG touch target */
  }

  .mobile-nav-item:hover,
  .mobile-nav-active {
    background: #f0f4ff;
    color: #113768;
  }

  .mobile-divider {
    height: 1px;
    background: #f0f0f0;
    margin: 10px 16px;
  }

  /* CTA button */
  .mobile-book-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin: 4px 16px 12px;
    padding: 14px 20px;
    background: #113768;
    color: #fff;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    font-family: "Lato", sans-serif;
    text-decoration: none;
    transition: background 0.2s;
    min-height: 48px;
  }
  .mobile-book-btn:hover {
    background: #ef9137;
  }

  /* Footer actions */
  .mobile-footer-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 16px;
  }

  .mobile-login-btn,
  .mobile-logout-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    font-family: "Lato", sans-serif;
    cursor: pointer;
    min-height: 48px;
    transition:
      background 0.15s,
      border-color 0.15s;
  }

  .mobile-login-btn {
    background: transparent;
    border: 1.5px solid #113768;
    color: #113768;
  }
  .mobile-login-btn:hover {
    background: #113768;
    color: #fff;
  }

  .mobile-logout-btn {
    background: transparent;
    border: 1.5px solid #dc3545;
    color: #dc3545;
  }
  .mobile-logout-btn:hover {
    background: #dc3545;
    color: #fff;
  }

  .sidebar-active {
    color: #42aaff !important;
    z-index: 20;
  }
}
</style>
