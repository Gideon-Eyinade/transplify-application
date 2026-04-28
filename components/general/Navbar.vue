<template>
  <header>
    <NuxtLink to="/">
      <div class="logo">
        <img src="~/assets/logos/Transplify-logo.png" alt="Company logo" />
      </div>
    </NuxtLink>

    <nav>
      <ul :class="{ active: menuOpen }">
        <li>
          <a
            @click="
              setActive('trips');
              navigateTo('/trips');
              menuOpen = false;
            "
            class="nav-product-link"
            :class="{
              'nav-product-active': activeProduct === 'trips',
            }"
            style="cursor: pointer"
            >Trips</a
          >
        </li>
        <li>
          <a
            @click="
              setActive('charter');
              scrollToSection('charter');
            "
            class="nav-product-link"
            :class="{ 'nav-product-active': activeProduct === 'charter' }"
            style="cursor: pointer"
            >Charter</a
          >
        </li>
        <li>
          <a
            @click="
              setActive('freightflow');
              scrollToSection('freightflow');
            "
            class="nav-product-link"
            :class="{ 'nav-product-active': activeProduct === 'freightflow' }"
            style="cursor: pointer"
            >FreightFlow</a
          >
        </li>
        <li class="mobile-auth-links">
          <a
            @click="
              navigateTo('/event/book/register');
              menuOpen = false;
            "
            class="mobile-book-now"
            >Register</a
          >
        </li>
        <li v-if="isLoggedIn" class="mobile-auth-links">
          <a
            @click="
              navigateTo('');
              menuOpen = false;
            "
            >My Bookings</a
          >
        </li>
        <li v-if="isLoggedIn" class="mobile-auth-links">
          <a
            @click="
              navigateTo('/charter/profile');
              menuOpen = false;
            "
            >Profile</a
          >
        </li>
        <li class="mobile-auth-links">
          <a
            v-if="isLoggedIn"
            @click="
              handleLogout();
              menuOpen = false;
            "
            class="mobile-logout"
            >Logout</a
          >
          <a
            v-else
            @click="
              navigateTo('/event/book/login');
              menuOpen = false;
            "
            class="mobile-login"
            >Login</a
          >
        </li>
      </ul>
    </nav>

    <div class="menu-toggle" @click="menuOpen = !menuOpen">
      <div></div>
      <div></div>
      <div></div>
    </div>

    <div class="header-buttons">
      <template v-if="isLoggedIn">
        <a
          class="header-btn2"
          @click="navigateTo('/event/book/register')"
          style="cursor: pointer"
          >Register</a
        >
        <a class="header-btn1" @click="navigateTo('')" style="cursor: pointer"
          >My Bookings</a
        >
        <a
          class="header-btn-logout"
          @click="handleLogout"
          style="cursor: pointer"
          >Logout</a
        >
      </template>
      <template v-else>
        <a
          class="header-btn2"
          @click="navigateTo('/event/book/register')"
          style="cursor: pointer"
          >Register</a
        >
        <a
          class="header-btn1"
          @click="navigateTo('/event/book/login')"
          style="cursor: pointer"
          >Login</a
        >
      </template>
    </div>
  </header>
</template>

<script setup>
const supabase = useSupabaseClient();
const isLoggedIn = ref(false);
const menuOpen = ref(false);
const route = useRoute();
const activeProduct = ref(null);

const setActive = (id) => {
  activeProduct.value = id;
};

watch(
  () => route.path,
  (path) => {
    if (path === "/trips") {
      activeProduct.value = "trips";
    } else if (path === "/") {
      // keep whichever section was last scrolled to
    } else {
      activeProduct.value = null;
    }
  },
  { immediate: true },
);

const checkAuth = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  isLoggedIn.value = !!session?.user;
};

const scrollToSection = async (id) => {
  menuOpen.value = false;
  if (useRoute().path !== "/") {
    await navigateTo("/");
    await nextTick();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  isLoggedIn.value = false;
  navigateTo("/");
};

onMounted(() => {
  checkAuth();

  supabase.auth.onAuthStateChange((event, session) => {
    isLoggedIn.value = !!session?.user;
  });
});
</script>

<style scoped>
.container {
  margin: 0 auto;
  padding: 20px 120px;
  position: sticky;
}

header {
  position: fixed;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  padding: 12px 120px;
  top: 0;
  background-color: #ffffff;
  z-index: 1000;
  width: 100%;
  font-family: "Lato", sans-serif;
  font-weight: 600;
  box-shadow:
    rgba(27, 31, 35, 0.04) 0px 1px 0px,
    rgba(255, 255, 255, 0.25) 0px 1px 0px inset;
}

.logo {
  cursor: pointer;
}

.logo img {
  width: 80px;
  transition: transform 0.3s ease;
  cursor: pointer;
}

nav {
  flex: 1;
  display: flex;
  justify-content: center;
  min-width: 0;
}

nav ul {
  display: flex;
  justify-content: center;
  align-items: center;
  list-style: none;
  gap: 24px;
  flex-wrap: nowrap;
  text-align: center;
}

nav ul li {
  white-space: nowrap;
}

nav ul li a {
  text-decoration: none;
  color: #113768;
  font-weight: 600;
  transition: color 0.3s ease;
  padding: 8px 12px;
  font-size: 19px;
  line-height: 21px;
  font-family: "General Sans Medium";
  white-space: nowrap;
}

.nav-product-link {
  white-space: nowrap;
  padding-bottom: 4px !important;
  border-bottom: 2px solid transparent;
  transition:
    color 0.18s ease,
    border-color 0.18s ease;
}

.nav-product-link:hover,
.nav-product-active {
  color: #ef9137 !important;
  border-color: #ef9137;
}

nav ul li a:hover {
  color: #ef9137;
}

.header-buttons {
  display: flex;
  gap: 15px;
  align-items: center;
}

.header-btn1 {
  border: solid 2px #113768;
  background: transparent;
  padding: 8px 20px;
  border-radius: 32px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  color: #113768;
  font-family: "General Sans Semibold";
}

.header-btn2 {
  background: #113768;
  color: #fff;
  padding: 10px 20px;
  border-radius: 32px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  font-family: "General Sans Regular";
}

.header-btn-logout {
  background: transparent;
  color: #dc3545;
  padding: 10px 20px;
  border-radius: 32px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  font-family: "General Sans Regular";
  border: solid 2px #dc3545;
}

.header-btn1:hover,
.header-btn2:hover {
  background-color: #ef9137;
  color: white;
}

.header-btn-logout:hover {
  background-color: #dc3545;
  color: white;
}

.mobile-auth-links {
  display: none;
}

/* Hamburger Menu */
.menu-toggle {
  display: none;
  flex-direction: column;
  cursor: pointer;
  margin-left: auto;
}

.menu-toggle div {
  width: 20px;
  height: 4px;
  background: #172940;
  margin: 5px 0;
  transition: all 0.3s ease;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30px 0;
}

.hero-text {
  max-width: 55%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hero-text h1 {
  padding: 20px 0;
  font-family: "Lato", sans-serif;
}

h1 {
  font-size: 55px;
  font-weight: bold;
  line-height: 1.2;
}

span {
  color: #ef9137;
  font-family: "Lato", sans-serif;
}

p {
  font-size: 18px;
  /* margin-top: 15px; */
  color: #475569;
}

.hero-buttons {
  margin-top: 30px;
}

.hero-buttons a {
  margin-right: 15px;
}

.hero-image {
  max-width: 40%;
}

.hero-image img {
  width: 500px;
  width: 100%;
  border-radius: 12px;
  height: 500px;
  object-fit: contain;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.hero-image img:hover {
  transform: scale(0.95);
  transition: 0.4s ease-in-out;
}

.features {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-top: 60px;
  text-align: center;
}

.feature {
  flex: 1;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.feature:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
}

.feature img {
  width: 60px;
  margin-bottom: 15px;
  transition: transform 0.3s ease;
  cursor: pointer;
}

img:hover {
  transform: scale(0.95);
}

.feature h3 {
  color: #171a1f;
  margin: 10px 0px;
}

.feature p {
  color: #475569;
}

/* Charter and FreightFlow Section */

.charter-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 160px 0;
  width: 100%;
  gap: 60px;
}

.FreightFlow-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 60px;
}

.charter-text-content {
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 28px;
}

.icon {
  display: inline-flex;
  background: #eaf0ff;
  padding: 10px;
  border-radius: 8px;
}

.icon img {
  color: #172940;
}

.charter-description {
  font-size: 16px;
  color: #555;
  margin: 10px 0 20px;
}

.charter-features {
  list-style: none;
  padding: 0;
}

.charter-features li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 15px 0;
}

.charter-features li::before {
  content: "\2714";
  color: #28a745;
  font-weight: bold;
}

.btn {
  display: inline-block;
  padding: 12px 20px;
  background: #172940;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  margin-top: 20px;
  align-self: flex-start;
}

.charter-image-content {
  width: 50%;
}

.charter-image-content img {
  width: 100%;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

img:hover {
  transform: scale(0.95);
}

/* Map Section */

/* .Maintrack-container {
    width: 100%;
    padding: 160px 0;
    
} */
.image-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 200px;
}

.image-content {
  max-width: 100%;
}

.image-content img {
  margin: 50px;
  width: 90%;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.map-texts {
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
  justify-content: center;
  text-align: center;
}

.reviews-container p,
.map-texts p {
  width: 60%;
}

.tracking-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  gap: 60px;
  margin-top: 60px;
}

.tracking-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  flex: 1;
  width: 50%;
}

.tracking-id {
  font-weight: bold;
}

.before-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.deli {
  background: #dcfce7;
  color: #16a34a;
  padding: 5px 10px;
  border-radius: 9999px;
}

.deli1 {
  background: #2563eb1a;
  color: #172940;
  padding: 7px 10px;
  border-radius: 9px;
  width: 50%;
}

.progress-bar {
  height: 5px;
  background: blue;
  border-radius: 5px;
  margin: 10px 0;
}

.status {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon {
  width: 40px;
  height: 40px;
  background: #dee1e6;
  color: white;
  border-radius: 20%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
}

.status-title {
  font-weight: bold;
}

.status-time {
  margin-left: auto;
  color: gray;
}

.delivered {
  color: green;
}

.map-container {
  height: 460px;
  width: 50%;
  flex: 1;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Testimonial Section */

.reviews-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
  text-align: center;
}

.testimonials {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-top: 60px;
}

.testimonial {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  flex: 1;
}

.stars {
  color: #ffcc00;
  font-size: 18px;
}

.text {
  font-style: italic;
  color: #444;
  margin: 10px 0;
}

.author {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 15px;
}

.author img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.author-info {
  text-align: left;
}

.author-info strong {
  display: block;
  font-size: 14px;
}

.author-info span {
  font-size: 12px;
  color: #666;
}

/* Contact Section */

.contact-container {
  display: flex;
  width: 100%;
  padding: 160px 0;
}

.contact-info {
  flex: 1;
  padding-right: 20px;
}

.contact-info h2 {
  margin-bottom: 10px;
}

.contact-info p {
  margin-bottom: 20px;
  color: #555;
}

.in-touch {
  color: black;
}

.info-item {
  display: flex;
  align-items: center;
  margin: 30px 0px;
}

.info-item .icon {
  margin-right: 10px;
  width: 60px;
  height: 50px;
  border-radius: 20px;
}

.contact-form {
  flex: 1;
  background: #fff;
  padding: 20px;
}

.contact-form label {
  font-weight: bold;
  display: block;
  margin: 10px 0 5px;
}

.contact-form input,
.contact-form textarea,
.contact-form select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 14px;
}

.contact-form button {
  width: 100%;
  background: #2962ff;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 5px;
  margin-top: 10px;
  cursor: pointer;
  font-size: 16px;
}

.contact-form button:hover {
  background: #0039cb;
}

@media (max-width: 768px) {
  .contact-container {
    flex-direction: column;
  }

  .contact-info {
    padding-right: 0;
    margin-bottom: 20px;
  }
}

/* footer */

.footer {
  background-color: #fff;
  padding: 40px 80px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
}

.footer-column {
  flex: 1;
  min-width: 200px;
  margin-bottom: 20px;
}

.footer img {
  width: 120px;
}

.footer h3 {
  font-size: 35px;
  margin-bottom: 15px;
  font-weight: 400;
}

.footer h4 {
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 400;
}

.footer p {
  font-size: 14px;
  color: grey;
  line-height: 1.5;
  width: 200px;
}

.footer ul {
  list-style: none;
}

.footer ul li {
  margin-bottom: 10px;
}

.footer ul li a {
  text-decoration: none;
  color: #333;
  font-size: 12px;
}

.footer ul li a:hover {
  text-decoration: underline;
}

.social-icons {
  display: flex;
  gap: 10px;
  margin-top: 25px;
}

.social-icons a {
  display: inline-block;
  width: 30px;
  height: 30px;
  background-color: #f1f1f1;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-bottom {
  text-align: center;
  padding: 20px;
  font-size: 14px;
  color: #6c757d;
  background-color: #fff;
  border-top: 1px solid #ddd;
}

/* Tablet Responsiveness */
@media (max-width: 1280px) {
  header {
    padding: 12px 40px;
  }

  nav ul {
    gap: 14px;
  }

  nav ul li a {
    font-size: 16px;
    padding: 6px 8px;
  }
}

@media (max-width: 1024px) {
  .container {
    padding: 20px 80px;
  }

  .hero-image img {
    max-width: 330px;
    border-radius: 8px;
  }

  h1 {
    font-size: 36px;
    font-weight: bold;
    line-height: 01;
  }

  p {
    font-size: 16px;
  }

  .hero {
    gap: 48px;
  }

  .hero-buttons {
    margin-top: 0px;
  }

  .btn {
    padding: 16px 6px;
  }

  .features {
    margin-top: 0px;
  }

  .charter-container,
  .Maintrack-container,
  .contact-container {
    padding: 100px 0;
  }

  .footer {
    display: block;
    padding: 40px 40px;
  }

  nav ul {
    gap: 0px;
  }

  .logo {
    font-size: 22px;
  }

  .header-btn {
    padding: 12px 18px;
  }

  .hero-buttons a {
    margin-right: 8px;
  }

  .btn {
    padding: 16px 9px;
  }
}

/* Tablet Responsiveness */
@media (max-width: 753px) {
  .menu-toggle {
    display: flex;
    margin-left: auto;
  }

  nav {
    width: auto;
    position: static;
  }

  nav ul {
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    background: white;
    width: 100%;
    padding: 40px 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 999;
  }

  nav ul.active {
    display: flex;
  }

  .mobile-auth-links {
    display: list-item;
  }

  .mobile-auth-links a {
    cursor: pointer;
  }

  .nav-product-link {
    border-bottom: none;
  }

  .mobile-book-now {
    background: #113768;
    color: #fff !important;
    padding: 10px 32px !important;
    border-radius: 32px;
    display: inline-block;
  }

  .mobile-login {
    background: transparent;
    border: 2px solid #113768;
    padding: 8px 32px !important;
    border-radius: 32px;
    display: inline-block;
  }

  .mobile-logout {
    color: #dc3545 !important;
  }

  .header-buttons {
    display: none;
  }

  header {
    padding: 20px;
  }
}

/* Mobile Responsiveness */
@media (max-width: 480px) {
  .hero {
    display: block;
  }

  .container {
    padding: 20px 40px;
    align-items: center;
  }

  .hero-text {
    max-width: 100%;
    margin-bottom: 60px;
    text-align: center;
  }

  h1 {
    font-size: 35px;
  }

  .hero-image img {
    max-width: 330px;
    align-items: center;
  }

  .features {
    display: block;
    gap: 8px;
  }

  .feature {
    margin: 20px 0;
  }

  .charter-container,
  .Maintrack-container,
  .contact-container {
    padding: 80px 0;
  }

  .charter-container,
  .FreightFlow-container,
  .testimonials {
    display: block;
  }

  .charter-text-content,
  .charter-image-content {
    width: 100%;
  }

  .charter-image-content img {
    margin-top: 40px;
  }

  .tracking-container {
    display: block;
  }

  .tracking-card,
  .map-container {
    width: 100%;
  }

  .map-container {
    margin-top: 40px;
  }

  .testimonial {
    margin: 20px 0;
  }

  .reviews-container p,
  .map-texts p {
    width: 100%;
  }

  .image-container {
    flex-direction: column;
    align-items: center;
  }

  .image-content {
    width: 100%;
  }

  .image-content img {
    width: 330px;
    margin: 20px 0;
  }
}
</style>
