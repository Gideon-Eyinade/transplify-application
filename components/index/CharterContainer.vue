<template>

  <div class="hero--container">
      <!-- <h2 class="text-content">Our Services</h2> -->
    <section class="hero">
      <div class="hero-image">
        <img src="~/assets/images/hiace.png" alt="Bus at night in mountains" />
      </div>
      <div class="hero-text">
        <h1>Charter</h1>
        <p>
          Book professional bus services for weddings, events, corporate
          functions, religious gatherings, tourism, and more.
        </p>
        <ul class="charter-features">
          <li>
            Wide range of vehicles including hiace, coaster, local buses, etc.
          </li>
          <!-- <li>Professional drivers with safety training</li> -->
          <!-- <li>Comprehensive insurance coverage</li> -->
          <li>Flexible booking options for any group size</li>
          <li>Available for single trips or multi-day events</li>
        </ul>

        <div class="hero-buttons">
          <a href="https://wa.me/+2347068105824" target="_blank" class="btn"
            >Book now
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup></script>
<style scoped>
.hero--container {
  background-color: #fff;
  padding: 40px 120px;
  font-family: "Lato", sans-serif;
}
/* .hero--container h2 {
  text-align: center;
  margin-bottom: 70px;
  font-size: 31px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
} */

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
/* .text{
  text-align: center;
} */
.hero-text {
  max-width: 50%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-image {
  max-width: 40%;
}

.hero-image img {
  object-fit: cover;
  width: 100%;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.hero-image img:hover {
  transform: scale(0.95);
  transition: 0.4s ease-in-out;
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
  font-size: 14px;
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
    gap: 12px;
  }

  .hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .hero {
    flex-direction: column-reverse;
    gap: 2px;               
  }

  .hero-image {
    max-width: 100%;
  }

  .hero-image img {
    object-fit: cover;
    width: 100%;
    border-radius: 12px;
  
  }

  .hero-text {
    max-width: 100%;
    align-items: flex-start;
    text-align: left;
    gap: 12px;
    padding-top: 12px;
  }

  .deli1 {
    width: 90%;
  }

  h1 {
    font-size: 24px;
    font-weight: bold;
  }

  p {
    font-size: 16px;
    text-align: left;
    width: 100%;
  }

  .hero-buttons {
    margin-top: 15px;
  }

  .btn {
    padding: 12px;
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

  .charter-features li {
    align-items: flex-start;
    text-align: left;
    font-size: 14px;
  }
}

/* Mobile Responsiveness */
@media (max-width: 480px) {
  .hero--container  {
    padding: 10px 12px;
    align-items: center;
  }
  .hero-text {
    max-width: 100%;
    margin-bottom: 60px;
    text-align: center;
  }
    .hero-image {
    max-width: 97%;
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
