<template>
  <div class="container">
    <div class="hire-vehicle">
      <h1>Hire a Vehicle</h1>
      <p>Choose from a wide range of vehicles available for hire.</p>
    </div>

    <div class="hire-vehicle-container">
      <div class="hire-vehicle-list">
        <div class="vehicle-list">
          <div class="Vehicle">
            <div class="vehicle-image">
              <NuxtLink to="/charter/coaster-bus">
                <img src="/assets/images/Coaster-bus.png" alt=""
              /></NuxtLink>
            </div>

            <div class="vehicle-details">
              <div>
                <h3 class="text">Coaster Bus</h3>
                <p>
                  Spacious, reliable, and built for comfort, the Transplify
                  Coaster Bus is the perfect choice for transporting medium to
                  large groups. With seating for up to 30 passengers, it’s ideal
                  for corporate events, staff shuttles, retreats, and
                  long-distance trips. Enjoy air-conditioned comfort, ample
                  legroom, and a smooth ride — all backed by Transplify’s
                  commitment to safety and punctuality.
                </p>
              </div>

              <div>
                <p style="font-size: 13px">Starting from</p>
                <h4 class="price">₦80,000.00</h4>
              </div>
            </div>

            <div class="vehicle-icons">
              <div class="vehicle-icon">
                <span class="span"
                  ><img src="/assets/images/seat_chair.png" alt="" />28
                  Seats</span
                >
                <span class="span"
                  ><img
                    src="/assets/images/Air-Conditioner.png"
                    alt=""
                  />A/C</span
                >
              </div>
              <div class="star">
                <span class="span"
                  ><img src="/assets/images/rating.png" alt="" />5.0</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hire-vehicle-list">
        <div class="vehicle-list">
          <div class="Vehicle">
            <div class="vehicle-image">
              <NuxtLink to="/charter/coaster-bus">
                <img src="/assets/images/Hiace-truck.jpg" alt="" />
              </NuxtLink>
            </div>

            <div class="vehicle-details">
              <div>
                <h3 class="text">Hiace Bus</h3>
                <p>
                  Our Hiace bus provides a comfortable and efficient solution
                  for group travel. Perfect for staff transport, corporate
                  shuttles, or event logistics, it seats up to 15 passengers in
                  air-conditioned comfort. Transplify ensures timely, safe, and
                  smooth rides every time.
                </p>
              </div>
              <div>
                <p style="font-size: 13px">Starting from</p>
                <h4 class="price">₦60,000.00</h4>
              </div>
            </div>

            <div class="vehicle-icons">
              <div class="vehicle-icon">
                <span class="span"
                  ><img src="/assets/images/seat_chair.png" alt="" />14
                  Seats</span
                >
                <span class="span"
                  ><img
                    src="/assets/images/Air-Conditioner.png"
                    alt=""
                  />A/C</span
                >
              </div>
              <div class="star">
                <span class="span"
                  ><img src="/assets/images/rating.png" alt="" />5.0</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.container {
  margin: auto 0;
  padding: 40px 120px;
}

.hire-vehicle-container {
  display: inline-flex;
  gap: 30px;
  margin: 20px 0;
}

.hire-vehicle {
  margin-top: 150px;
}

.hire-vehicle h1 {
  margin-bottom: 10px;
  font-size: 28px;
}

.hire-vehicle-list {
  max-width: 50%;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  border-radius: 20px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
}

.price {
  color: #113768;
  font-size: 16px;
}

.vehicle-image {
  border-radius: 20px;
  text-align: center;
  padding: 10px 20px;
  background-color: #fdf9f3;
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
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.vehicle-details h3 {
  margin: 10px 0;
}

.vehicle-details p {
  width: 90%;
  font-size: 15px;
  line-height: 22px;
  color: rgb(94, 94, 94);
}

.vehicle-icons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  margin-top: 20px;
  border-top: 1px solid rgb(226, 226, 226);
}

.vehicle-icon {
  align-items: center;
  text-align: center;
  display: flex;
  gap: 30px;
  margin: 20px 0;
  width: 40%;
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
}

p {
  font-size: 16px;
  color: #113768;
  width: 100%;
  font-family: "Lato", sans-serif;
  font-weight: 400;
}

@media (max-width: 1024px) {
  .container {
    padding: 10px 12px;
  }

  .hire-vehicle {
    margin-top: 50px;
    padding: 1px 1px;
  }

  .vehicle-icon {
    width: 100%;
  }

  h3 {
    font-size: 18px;
  }

  .price {
    font-size: 14px;
  }

  /* .vehicle-details {
        display: block;
    }

    .vehicle-details h3 {
        margin: 10px 0;
    } */
}

@media (max-width: 480px) {
  .container {
    padding: 0;
  }

  .hire-vehicle {
    width: 97%;
    /* align-items: center; */
    text-align: center;
  }

  .hire-vehicle h1 {
    font-size: 28px;
  }

  .hire-vehicle-container {
    display: block;
    padding: 0;
  }

  .hire-vehicle {
    margin-top: 50px;
    padding: 0;
  }

  .hire-vehicle-list {
    max-width: 100%;
  }

  /* .vehicle-details {
        display: block;
    }

    .vehicle-details h3 {
        margin: 10px 0;
    } */
}
</style>
