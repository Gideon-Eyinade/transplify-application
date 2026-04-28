<template>
  <section class="image-container">
    <div class="image-content">
      <img src="./img/AdobeStock_coaster bus.jpeg" alt="" />
      <img src="./img/AdobeStock-Household-item.jpeg" alt="" />
    </div>

    <div class="image-content">
      <img src="./img/AdobeStock-Prado.jpeg" alt="" />
      <img src="./img/AdobeStock_moving truck.jpeg" alt="" />
    </div>
  </section>
</template>

<script setup></script>
<style scoped>
.hero--container {
  background-color: #fff;
  padding: 20px 120px;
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
  font-size: 21px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
}

span {
  color: #ef9137;
  font-family: "Lato", sans-serif;
}

p {
  font-size: 16px;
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
  border-radius: 12px;
}

.hero-image img {
  width: 500px;
  width: 100%;
  border-radius: 12px;
  height: 300px;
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

.charter-description {
  font-size: 16px;
  color: #113768;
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
  color: #113768;
  font-weight: 400;
}
.charter-features li::before {
  content: "\2714";
  color: #28a745;
  font-weight: bold;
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
