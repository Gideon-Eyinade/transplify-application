<template>
  <div class="container">
    <h2 class="text-content">Product Offerings</h2>
    <section class="image-container">
      <div class="image-content">
        <img src="/assets/images/Coaster-bus.png" alt="" />
        <h3>Book a Coaster Bus</h3>
        <img src="/assets/images/AdobeStock-Household-item.jpeg" alt="" />
        <h3>Are you relocating?</h3>
        <img src="/assets/images/3-tons-image.jpg" alt="" />
        <h3>In need of a bus/truck for logistics?</h3>
      </div>

      <div class="image-content">
        <img src="/assets/images/Hiace-truck.jpg" alt="" />
        <h3>Book a Hiace Bus</h3>
        <img src="/assets/images/PradoJeep.jpg" alt="" />
        <h3>In need of a Prado Jeep?</h3>
        <img src="/assets/images/15-tons-image.jpg" alt="" />
        <h3>Does your business/company want to move goods?</h3>
      </div>
    </section>
  </div>
</template>

<script setup></script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fdf9f3;
  padding: 40px 120px;
  margin-top: 2rem;
}

.container h2 {
  font-size: 35px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
  margin-bottom: 20px;
}

.text-content {
  text-align: center;
  position: relative;
}

.image-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.image-content {
  max-width: 100%;
}

.image-content h3 {
  text-align: center;
  margin-bottom: 70px;
  font-size: 21px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
}

.image-content img {
  margin: 20px;
  width: 90%;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.image-content img {
  /* max-width: 400px; */
  object-fit: contain;
  transition: transform 0.3s ease;
  cursor: pointer;
  border-radius: 20px;
}

.image-content img:hover {
  transform: scale(0.95);
}

@media (max-width: 1024px) {
  .container {
    padding: 0;
  }
}


@media (max-width: 480px) {
  .container {
    padding: 0;
  }

  .image-container {
    flex-direction: column;
  }
}
</style>
