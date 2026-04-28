<template>
  <section class="features">
    <div class="feature">
      <span class="deli1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          class="bi bi-truck-front"
          viewBox="0 0 16 16"
        >
          <path
            d="M5 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0m8 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-6-1a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zM4 2a1 1 0 0 0-1 1v3.9c0 .625.562 1.092 1.17.994C5.075 7.747 6.792 7.5 8 7.5s2.925.247 3.83.394A1.008 1.008 0 0 0 13 6.9V3a1 1 0 0 0-1-1zm0 1h8v3.9q0 .002 0 0l-.002.004-.005.002h-.004C11.088 6.761 9.299 6.5 8 6.5s-3.088.26-3.99.406h-.003l-.005-.002L4 6.9q0 .002 0 0z"
          />
          <path
            d="M1 2.5A2.5 2.5 0 0 1 3.5 0h9A2.5 2.5 0 0 1 15 2.5v9c0 .818-.393 1.544-1 2v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V14H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a2.5 2.5 0 0 1-1-2zM3.5 1A1.5 1.5 0 0 0 2 2.5v9A1.5 1.5 0 0 0 3.5 13h9a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 12.5 1z"
          />
        </svg>
      </span>

      <h3>Charter</h3>
      <p>Bus booking</p>
    </div>
    <div class="feature">
      <span class="deli1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          class="bi bi-truck"
          viewBox="0 0 16 16"
        >
          <path
            d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
          /></svg
      ></span>

      <h3>FreightFlow</h3>
      <p>Truck booking</p>
    </div>
  </section>
</template>

<script setup></script>
<style scoped>
.hero--container {
  background-color: #fdf9f3;
  padding: 80px 120px;
  font-family: "Lato", sans-serif;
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
  gap: 16px;
}

.hero-text h1 {
  font-family: "Lato", sans-serif;
}

h1 {
  font-size: 55px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
}

span {
  color: #ef9137;
  font-family: "Lato", sans-serif;
}

p {
  font-size: 18px;
  color: #113768;
  width: 80%;
  font-family: "Lato", sans-serif;
  font-weight: 400;
}

.hero-buttons {
  margin-top: 20px;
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

.deli {
  background: #dcfce7;
  color: #16a34a;
  padding: 5px 10px;
  border-radius: 9999px;
}

.deli1 {
  background: #2563eb1a;
  color: #113768;
  padding: 7px 10px;
  border-radius: 9px;
  width: 50%;
  font-weight: 400;
}

.btn {
  background: #113768;
  color: #fff;
  padding: 12px 24px;
  border-radius: 6px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  font-weight: 400;
}

.btn:hover {
  background-color: #ef9137;
  color: white;
}

/* Tablet Responsiveness */
@media (max-width: 1024px) {
  .hero--container {
    padding: 10px 12px;
    gap: 1rem;
  }

  .hero-text {
    width: 100%;
    align-items: center;
    gap: 20px;
  }

  .hero-image {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-image img {
    width: 1000px;
    border-radius: 12px;
    height: 500px;
    object-fit: contain;
    transition: transform 0.3s ease;
    cursor: pointer;
    background: orangered;
  }

  .deli1 {
    width: 90%;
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
    margin-top: 15px;
  }

  .btn {
    padding: 12px;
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
}
</style>
