<template>
  <div class="container">
    <footer class="footer">
      <div class="footer-column">
        <h4>Transplify</h4>
        <p>
          Connecting you with reliable, vetted, and affordable transportation
          and logistics solutions.
        </p>
        <div class="social-icons"></div>
      </div>
      <div class="footer-column">
        <h4>Services</h4>
        <ul>
          <li><a href="">Charter</a></li>
          <li><a href="">FreightFlow</a></li>
          <li><a href="">Reserve</a></li>
        </ul>
      </div>
      <div class="footer-column">
        <h4>Company</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Our Team</a></li>
          <li><a href="#">Testimonials</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>
      <div class="footer-column">
        <h4>Legal</h4>
        <ul>
          <li><NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink></li>
          <li><a href="#">Terms of Service</a></li>
          <li><a href="#">Cookie Policy</a></li>
        </ul>
      </div>
    </footer>
    <div class="footer-bottom">
      &copy; {{ new Date().getFullYear() }} Transplify. All rights reserved.
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.container {
  background: #113768;
}

.footer {
  padding: 40px 80px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  font-family: "Lato", sans-serif;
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
  color: #fff;
}
.footer h4 {
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 400;
  color: #fff;
}
.footer p {
  font-size: 14px;
  color: #fff;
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
  color: #fff;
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
  color: #fff;
  font-family: "Lato", sans-serif;
}

@media (max-width: 1024px) {
  .footer {
    display: block;
    padding: 40px 40px;
  }
}
</style>
