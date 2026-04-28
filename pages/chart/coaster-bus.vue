<template>
  <div class="container">
    <div class="hire-vehicle-list">
      <div class="vehicle-list">
        <div class="Vehicle">
          <div class="vehicle-image">
            <img src="/assets/images/Coaster-bus.png" alt="" />
          </div>

          <div class="vehicle-details">
            <div>
              <h3 class="text">Coaster Bus</h3>
              <div class="star">
                <span class="span"
                  ><img src="/assets/images/rating.png" alt="" />5.0</span
                >
              </div>
            </div>

            <div>
              <p style="font-size: 13px">Starting from</p>
              <h4 class="price">₦80,000.00</h4>
            </div>
          </div>

          <div class="vehicle-description">
            <p>
              Spacious, reliable, and built for comfort, the Transplify Coaster
              Bus is the perfect choice for transporting medium to large groups.
              With seating for up to 30 passengers, it’s ideal for corporate
              events, staff shuttles, retreats, and long-distance trips. Enjoy
              air-conditioned comfort, ample legroom, and a smooth ride — all
              backed by Transplify’s commitment to safety and punctuality.
            </p>
          </div>
        </div>
      </div>

      <div class="rental_time">
        <div>
          <p>Departure Date</p>
          <input type="date" value="" />
        </div>
        <div>
          <p>Departure Time</p>
          <input type="time" value="" />
        </div>
      </div>

      <div class="location_container">
        <div class="location_description">
          <div class="location_input">
            <i class="fas fa-circle icon"></i>
            <input type="text" name="" id="" placeholder="Pick up location" />
          </div>

          <div class="location_input">
            <i class="fas fa-location-dot icon"></i>
            <input type="text" name="" id="" placeholder="Search destination" />
          </div>
        </div>
      </div>

      <div class="cart_wrapper">
        <h3>Number of Vehicles</h3>
        <div class="cart_container">
          <div class="cart_content">
            <p class="sign minus">-</p>
            <p class="number">0</p>
            <p class="sign plus">+</p>
          </div>
          <button><a href="">Proceed</a></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.container {
  padding: 100px 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex-direction: column;
}

.hire-vehicle-list {
  width: 60%;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  margin: 40px 0;

  flex-direction: column;
}

.price {
  color: #113768;
}

.vehicle-image {
  border-radius: 20px;
  text-align: center;
  padding: 20px 20px;
  background-color: #fdf9f3;
  margin: 20px 0;
}

.vehicle-image img {
  margin: 20px 0;
  width: 100%;
  border-radius: 15px;
  object-fit: contain;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.vehicle-image img:hover {
  transform: scale(0.95);
}

.vehicle-details {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.vehicle-details h3 {
  margin: 10px 0;
}

.vehicle-description p {
  line-height: 25px;
  font-size: 16px;
  margin-top: 1rem;
}

/* .vehicle-details p {
    width: 90%;
    font-size: 15px;
    line-height: 22px;
    color: rgb(94, 94, 94);
} */

.vehicle-icons {
  display: flex;
  align-items: center;
  text-align: center;
  margin-top: 20px;
}

.vehicle-icon {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin: 20px 0;
}

.span {
  align-items: center;
  text-align: center;
  display: flex;
  color: #5e5e5e;
  gap: 5px;
  font-size: 16px;
  color: #113768;
  width: 100%;
  font-family: "Lato", sans-serif;
  font-weight: 400;
}

.span p {
  text-align: start;
}

h1 {
  font-size: 40px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
}

h3 {
  font-size: 21px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
  text-align: start;
}

p {
  font-size: 16px;
  color: #113768;
  width: 100%;
  font-family: "Lato", sans-serif;
  font-weight: 400;
}

.cart_wrapper h3 {
  margin-top: 50px;
  font-size: 16px;
}

.cart_container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  margin: 20px 0;
}

.cart_content {
  display: flex;
  gap: 100px;
  padding: 10px 50px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
  border-radius: 10px;
}

.sign {
  padding: 7.5px 15px;

  border-radius: 50%;
  cursor: pointer;
  text-align: center;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.minus {
}

.plus {
}

.number {
  padding: 10px;
  border-radius: 50%;
  color: black;
  cursor: pointer;
}

button {
  border: none;
  color: white;
  cursor: pointer;
  background: #113768;
  transition: transform 0.3s ease;
  padding: 20px 80px;
}

button:hover {
  background-color: #ef9137;
  color: white;
  transition: 0.3s ease-in;
}

.rental_container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rental_content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rental_descriptions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rental_time {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
  margin: 1.5rem 0 1rem;
}

.rental_time div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rental_time div p {
  font-size: 14px;
}

.rental_time input {
  width: 50%;
  height: 50px;
  font-size: 16px;
  border: none;
  outline: none;
  background: #f0f8ff;
  color: #113768;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.rental_time input:focus {
  border: 1px solid #113768;
}

.location_input input {
  width: 50%;
  height: 50px;
  font-size: 14px;
  border: none;
  outline: none;
  background: #f0f8ff;
  color: #113768;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.location_input input::placeholder {
  background: white;
}

.location_input {
  position: relative;
  width: 100%;
  height: 50px;
  margin: 30px 0;
}

.clear-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  cursor: pointer;
  font-size: 16px;
  pointer-events: auto;
}

.icon {
  position: absolute;
  left: -15px;
  top: 40%;
  font-size: 12px;
}

@media (max-width: 1024px) {
  .container {
    padding: 10px 12px;
  }

  .hire-vehicle {
    margin-top: 50px;
    padding: 1px 1px;
  }

  .hire-vehicle-list {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .container {
    margin: auto 0;
    padding: 10px;
  }

  .hire-vehicle-container {
    width: 100%;
  }

  .vehicle-list {
    width: 100%;
  }

  .vehicle-icons {
    width: 100%;
  }

  .vehicle-icon {
    width: 100%;
  }

  .vehicle-description p {
    line-height: 25px;
    font-size: 16px;
  }

  .cart_container {
    display: block;
  }

  .cart_content {
    width: 100%;
    margin-bottom: 30px;
    gap: 0;
  }

  .minus {
    width: 50px;
  }

  .plus {
    width: 50px;
  }
}
</style>
