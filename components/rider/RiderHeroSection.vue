<template>
  <div class="hero--container">
    <section class="hero">
      <div class="hero-text">
        <span class="deli1">Simplifying Transportation and Logistics</span>
        <h1>Seamless <span>Bookings</span>, Smarter <span>Movement </span></h1>
        <p>
          Connecting you with reliable, vetted, and affordable transportation
          and logistics solutions.
        </p>
        <div class="hero-buttons">
          <a
            href="https://forms.gle/fqNCHj2e1A6Lqfun7"
            target="_blank"
            class="btn"
            >Become a rider
          </a>
          <div class="users">
            <p class="users-text">Customers include:</p>
            <div class="users-image">
              <img
                src="/assets/logos/OmniRetail.png"
                alt=""
                class="omniretail"
              />
              <img src="/assets/logos/Romson-logo.png" alt="" class="romson" />
              <img
                src="/assets/logos/ernst-young-seeklogo.png"
                alt=""
                class="ey"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="hero-image">
        <img
          src="~/assets/images/scooter.jpg"
          alt="Bus at night in mountains"
        />
      </div>
    </section>
  </div>
</template>

<script setup></script>
<style scoped>
.hero--container {
  background-color: #fdf9f3;
  padding: 80px 120px;
  font-family: "Lato", sans-serif;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 100px 120px 30px;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 100px 0 30px;
}

.hero-text {
  max-width: 50%;
  display: flex;
  flex-direction: column;
  gap: 24px;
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

.users {
  margin-top: 70px;
}

.users-text {
  font-size: 16px;
  font-style: italic;
}

.omniretail {
  width: 20%;
}
.romson {
  width: 15%;
}
.ey {
  width: 10%;
  margin-bottom: 22px;
  margin-left: 23px;
}
.users-image {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
}

.hero-image {
  max-width: 50%;
}

.hero-image img {
  width: 100%;
  border-radius: 16px;
  height: 500px;
  object-fit: contain;
  transition: transform 0.3s ease;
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
    padding: 50px 12px;
    gap: 1rem;
  }

  .hero {
    padding: 10px 0 30px;
  }

  .hero-image {
    max-width: 100%;
  }

  .hero-image img {
    object-fit: cover;
    width: 100%;
    border-radius: 16px;
    height: 500px;
  }

  .hero-text {
    width: 100%;

    gap: 20px;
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
    font-size: 14px;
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
    align-items: center;
  }

  .users p {
    width: 100%;
  }

  .users-image {
    justify-content: center;
  }

  .hero-image {
    max-width: 98%;
  }

  h1 {
    font-size: 35px;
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
