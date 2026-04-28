<template>
  <section class="tm-section">
    <div class="tm-container">
      <div class="tm-header">
        <span class="tm-badge">Testimonials</span>
        <h2 class="tm-heading">What our riders and organisers say</h2>
        <p class="tm-sub">
          Real stories from the people who move with Transplify.
        </p>
      </div>

      <div class="tm-columns">
        <div class="tm-col tm-col-mobile">
          <div
            class="tm-track"
            :style="{ animationDuration: '32s' }"
          >
            <div
              class="tm-card"
              v-for="(t, i) in doubled(firstColumn)"
              :key="`c1-${i}`"
            >
              <p class="tm-text">{{ t.text }}</p>
              <div class="tm-author">
                <div class="tm-author-meta">
                  <span class="tm-name">{{ t.name }}</span>
                  <span class="tm-role">{{ t.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="tm-col tm-col-tablet">
          <div
            class="tm-track"
            :style="{ animationDuration: '38s' }"
          >
            <div
              class="tm-card"
              v-for="(t, i) in doubled(secondColumn)"
              :key="`c2-${i}`"
            >
              <p class="tm-text">{{ t.text }}</p>
              <div class="tm-author">
                <div class="tm-author-meta">
                  <span class="tm-name">{{ t.name }}</span>
                  <span class="tm-role">{{ t.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="tm-col tm-col-desktop">
          <div
            class="tm-track"
            :style="{ animationDuration: '35s' }"
          >
            <div
              class="tm-card"
              v-for="(t, i) in doubled(thirdColumn)"
              :key="`c3-${i}`"
            >
              <p class="tm-text">{{ t.text }}</p>
              <div class="tm-author">
                <div class="tm-author-meta">
                  <span class="tm-name">{{ t.name }}</span>
                  <span class="tm-role">{{ t.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: "I was not expecting the driver as early as I saw him. The pickup was smooth, the movement too was so smooth, and the offloading was great. Thank you very much for your service.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Victor Chukwuemeke",
    role: "Software Engineer",
  },
  {
    text: "How I stressed these guys this period — I would have been tired if it were me. Their patience was incredible.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Uduak",
    role: "Romson Oilfield Services",
  },
  {
    text: "Transplify for the win! Arrival and departure times were right on point. AC to and fro. I particularly loved the exclusivity of the blinds. 100 over 10 service.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Busola Sofowora",
    role: "Marketing Expert",
  },
  {
    text: "The services rendered by Transplify were excellent. The coaster bus arrived before the agreed time and the interior was spotless. Premium comfort throughout.",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    name: "Dafe",
    role: "Software Engineer",
  },
  {
    text: "We used Transplify to move our guests for our wedding. Everything went without a hitch. Organised, flexible, efficient. We'll definitely use them again.",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    name: "Jeremiah Odugbose",
    role: "DevOps Engineer",
  },
  {
    text: "Using Transplify for personal travel has been a breeze. Booking is easy, vehicles are clean and well-maintained, and the drivers are always polite.",
    image: "https://randomuser.me/api/portraits/women/25.jpg",
    name: "Faith",
    role: "Content Marketer",
  },
  {
    text: "Their team handled our corporate event transport end-to-end. The coordinator dashboard gave us full visibility into every trip. Zero stress.",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Tunde Akinola",
    role: "Operations Lead",
  },
  {
    text: "The wallet system made recurring bookings painless. My team funds once and rides on schedule — no more chasing unpaid seats every week.",
    image: "https://randomuser.me/api/portraits/women/17.jpg",
    name: "Chiamaka Obi",
    role: "HR Manager",
  },
  {
    text: "Transparent pricing, professional drivers, and on-time arrivals every single time. Transplify is the gold standard for group transport in Nigeria.",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
    name: "Adeyemi Ogunleye",
    role: "Event Planner",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const doubled = (arr: Testimonial[]) => [...arr, ...arr];
</script>

<style scoped>
.tm-section {
  background: #fdf9f3;
  padding: 80px 0;
  position: relative;
}

.tm-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.tm-header {
  max-width: 540px;
  margin: 0 auto 48px;
  text-align: center;
}

.tm-badge {
  display: inline-block;
  background: #eaf0ff;
  color: #113768;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.tm-heading {
  font-family: "Lexend", sans-serif;
  font-size: clamp(26px, 3.6vw, 44px);
  font-weight: 800;
  color: #113768;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0 0 12px;
}

.tm-sub {
  color: #4a5568;
  font-size: 15px;
  margin: 0;
  line-height: 1.6;
}

.tm-columns {
  display: flex;
  justify-content: center;
  gap: 20px;
  max-height: 720px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent,
    black 20%,
    black 80%,
    transparent
  );
  mask-image: linear-gradient(
    to bottom,
    transparent,
    black 20%,
    black 80%,
    transparent
  );
}

.tm-col {
  flex: 0 0 auto;
  width: 320px;
  max-width: 100%;
  overflow: hidden;
}

.tm-col-tablet,
.tm-col-desktop {
  display: none;
}

.tm-track {
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: tm-marquee linear infinite;
}

.tm-track:hover {
  animation-play-state: paused;
}

@keyframes tm-marquee {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-50%);
  }
}

.tm-card {
  background: #ffffff;
  border: 1px solid rgba(17, 55, 104, 0.08);
  border-radius: 18px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(17, 55, 104, 0.06);
}

.tm-text {
  font-size: 15px;
  line-height: 1.6;
  color: #333;
  margin: 0 0 18px;
}

.tm-author {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid rgba(17, 55, 104, 0.08);
  padding-top: 14px;
}

.tm-author-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.tm-name {
  font-weight: 600;
  color: #113768;
  font-size: 14px;
}

.tm-role {
  font-size: 12px;
  color: #6b7280;
}

@media (min-width: 768px) {
  .tm-col-tablet {
    display: block;
  }
}

@media (min-width: 1100px) {
  .tm-col-desktop {
    display: block;
  }
}
</style>
