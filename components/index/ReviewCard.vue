<template>
  <div class="review_container">
    <div class="review">
      <h1>Reviews</h1>
      <h3>Don’t just take our word for it</h3>
      <P>Hear from some of our amazing customers.</P>
    </div>

    <div class="review_wrapper">
      <div class="review_content">
        <p class="review_text">
          I must say sincerely I was not expecting the driver as early as I saw
          him, the packing was smooth, the movement too was so smooth, no
          hurdle, no issue, and the offloading also, not to mention how I kept
          asking questions and raising demands, but yet quite warm in responding
          and patient. Thank you very much for your service
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle (1).png" alt=""> -->
          <div class="review_description">
            <h5>Victor Chukwuemeke</h5>
            <p>Software Engineer</p>
          </div>
        </div>
      </div>

      <div class="review_content">
        <p class="review_text">
          How I stressed these guys this period ehn. I would be tired if it were
          me.
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle (1).png" alt=""> -->
          <div class="review_description">
            <h5>Uduak</h5>
            <p>Romson Oilfield Services</p>
          </div>
        </div>
      </div>

      <div class="review_content">
        <!-- <img src="/assets/images/review.png" alt=""> -->
        <p class="review_text">
          Transplify for the win! 💪🏾 The arrival and departure times were right
          on point. AC to and ffrrrooo! I particularly like the exclusivity of
          the bus provided by the blinds. 100 over 10 service.
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle.png" alt=""> -->
          <div class="review_description">
            <h5>Busola Sofowora</h5>
            <p>Marketing Expert</p>
          </div>
        </div>
      </div>
    </div>

    <div class="review_wrapper">
      <div class="review_content">
        <p class="review_text">
          The services rendered by Transplify were excellent. The coaster bus
          arrived before the agreed time, both the interior and exteriors of the
          vehicle were very neat, and we were provided with premium comfort. I'd
          recommend Transplify over and over again, and I'll definitely be back.
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle (1).png" alt=""> -->
          <div class="review_description">
            <h5>Dafe</h5>
            <p>Software Engineer</p>
          </div>
        </div>
      </div>

      <div class="review_content">
        <!-- <img src="/assets/images/review.png" alt=""> -->
        <p class="review_text">
          We used Transplify to move our guests for our wedding. Everything went
          without a hitch. Their team was organized, flexible, and efficient –
          exactly what we needed. We'll definitely use them again.
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle (1).png" alt=""> -->
          <div class="review_description">
            <h5>Jeremiah Odugbose</h5>
            <p>Devops Engineer</p>
          </div>
        </div>
      </div>

      <div class="review_content">
        <!-- <img src="/assets/images/review.png" alt=""> -->
        <p class="review_text">
          Using Transplify for personal travel has been a breeze. Booking is
          easy, vehicles are clean and well-maintained, and the drivers are
          always polite. I feel safe and comfortable every time I ride with
          them.
        </p>
        <div class="review_image_container">
          <!-- <img src="/assets/images/Rectangle (1).png" alt=""> -->
          <div class="review_description">
            <h5>Faith</h5>
            <p>Content Marketer</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.review_container {
  background-color: #fff;
  padding: 40px 120px;
  font-family: "Lato", sans-serif;
}

.review {
  margin: 30px 0;
  text-align: center;
}

h1 {
  font-size: 40px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
}

h3,
h5 {
  font-size: 21px;
  font-weight: bold;
  line-height: 1.2;
  color: #113768;
  margin: 5px 0;
}

p {
  font-size: 16px;
  color: #113768;
  width: 100%;
  font-family: "Lato", sans-serif;
  font-weight: 400;
}

.review_wrapper {
  display: flex;
  gap: 20px;
  justify-content: space-between;
  /* white-space: nowrap; */
  animation: scroll-left 30s linear infinite;
  /* margin: 10px 0; */
}

.review_content {
  width: 100%;
  background: #fff;
  padding: 30px 18px;
  border-radius: 10px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  margin: 20px 0;
  line-height: 28px;
}

.review_content img {
  margin: 10px 0;
}

.review_image_container {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 10px 0;
}

.review_image_container img {
  border-radius: 99px;
  background-color: rgb(237, 244, 247);
}

/* 
  @keyframes scroll-left {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-70%);
      }
    } */

@media (max-width: 1024px) {
  .review_container {
    padding: 40px 12px;
  }
}

@media (max-width: 480px) {
  .review_container {
    padding: 4rem 2rem;
  }

  .review_wrapper {
    display: block;
    white-space: initial;
    width: 100%;
  }
}
</style>
