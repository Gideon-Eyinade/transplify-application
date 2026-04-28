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

      <div class="hamburger-routes" v-if="isDisplayingMenu">
        <div
          class="nav-button"
          @click="showHomePage"
          :class="{ 'nav-button-active': isDisplayingPage == 1 }"
        >
          Charter
        </div>

        <div
          class="nav-button"
          @click="showServicesPage"
          :class="{ 'nav-button-active': isDisplayingPage == 2 }"
        >
          FreightFlow
        </div>

        <div
          class="nav-button"
          @click="showContactUsPage"
          :class="{ 'nav-button-active': isDisplayingPage == 3 }"
        >
          Reserve
        </div>

        <div class="hero-buttons">
          <a href="https://wa.me/+2347068105824" target="_blank" class="btn"
            >Book now
          </a>
        </div>
      </div>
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
const isDisplayingPage = ref(1);
const isDisplayingMenu = ref(false);
const toggleHamburgerMenu = () => {
  isDisplayingMenu.value = !isDisplayingMenu.value;
};
const showHomePage = () => {
  isDisplayingPage.value = 1;
  isDisplayingMenu.value = false;
  navigateTo("/");
};
const showServicesPage = () => {
  isDisplayingPage.value = 2;
  isDisplayingMenu.value = false;
  navigateTo("/");
};
const showContactUsPage = () => {
  isDisplayingPage.value = 3;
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
  }

  .mobile-view--navbar {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 24px;
  }

  .mobile-view--navbar.active {
    display: flex !important;
  }

  .logo {
    height: 70px;
    width: 70px;
    object-fit: cover;
  }

  .hamburger-menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    margin-bottom: 12px;
    width: 100%;
  }

  .hamburger-routes {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    width: 100%;
    font-size: 1.25rem;
  }

  .hamburger-routes div {
    color: #000;
    cursor: pointer;
    font-family: "Lato", sans-serif;
  }

  .sidebar-active {
    color: #42aaff !important;
    z-index: 20;
  }
}
</style>
