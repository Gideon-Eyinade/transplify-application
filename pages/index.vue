<template>
  <section
    class="hero-container"
    style="
      background: url(&quot;https://res.cloudinary.com/dgdteyucq/image/upload/v1767833027/transplify/hero-bg_qdiinl.png&quot;);
      background-position: center;
      background-size: cover;
    "
  >
    <div class="lines"></div>
    <div class="stars"></div>
    <div class="hero-content">
      <div class="hero-text">
        <h1>
          Affordable, reliable transport for <br />
          <span class="rotating-test" :class="animationClass">{{
            currentWord
          }}</span>
        </h1>
        <p style="margin: 18px 0 -6px">
          One platform for charters and cargo — flexible schedules, clear
          pricing, and full visibility.
        </p>
        <div class="hero-buttons">
          <a class="btn" @click="bookNow()" style="cursor: pointer"
            >Book now <img src="/assets/images/arrow-right.svg" alt="" />
          </a>
        </div>
      </div>

      <div class="hero-video">
        <video
          src="https://res.cloudinary.com/dgdteyucq/video/upload/v1769033280/transplify/Transplify-animation_ye1khg.mp4"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
        ></video>
      </div>
    </div>

    <div class="hero-clients">
      <p>Clients we have served</p>
      <LogoCloud :logos="clientLogos" />
    </div>
  </section>

  <ProductsZoom :products="mobilityProducts" />

  <section class="services-container" style="margin-top: -50px">
    <div class="services-content">
      <span class="deli1">Our Services</span>
      <h3>Find the right service for your need</h3>
    </div>
    <div id="charter" class="services-cards">
      <div class="services-cards-image">
        <img :src="currentServiceImage" :class="{ fade: imageFade }" alt="" />
      </div>
      <div class="services-cards-text">
        <h5>Charter</h5>
        <p>
          Group travel made simple — book vetted buses and professional drivers
          for weddings, events, and tours.
        </p>
        <div class="hero-buttons">
          <a class="btn" @click="bookNow()" style="cursor: pointer"
            >Book now
          </a>
        </div>
      </div>
    </div>

    <div id="freightflow" class="services-cards">
      <div class="services-cards-text">
        <h5>FreightFlow</h5>
        <p>
          Move your goods with reliable, on-demand trucks. Ideal for household
          moves, office equipment, agro-produce, healthcare supplies, etc.
        </p>
        <div class="hero-buttons">
          <a class="btn" @click="bookNow()">Book now </a>
        </div>
      </div>

      <div class="services-cards-image">
        <img :src="currentFreightImage" alt="" :class="{ fade: freightFade }" />
      </div>
    </div>

    <!-- Reserve section hidden for now -->
    <!-- <div class="services-cards">
      <div class="services-cards-image">
        <img :src="currentReserveImage" alt="" :class="{ fade: reserveFade }" />
      </div>
      <div class="services-cards-text">
        <h5>Reserve</h5>
        <p>
          Reserve premium vehicles for event, VIP transfers, and business trips.
        </p>
        <div class="hero-buttons">
          <a class="btn" @click="bookNow()" style="cursor: pointer"
            >Book now
          </a>
        </div>
      </div>
    </div> -->
  </section>

  <section
    class="services-container"
    ref="resultsSection"
    style="margin-top: -120px"
  >
    <div class="services-content">
      <span class="deli1">Our Results</span>
      <h3>The numbers that keep us moving</h3>
    </div>

    <div class="results-container">
      <div
        class="results-content"
        v-for="(item, index) in results"
        :key="index"
      >
        <h1>{{ item.current }}+</h1>
        <p>{{ item.label }}</p>
      </div>
    </div>
  </section>

  <!-- <section class="services-container">
    <div class="services-content">
      <span class="deli1">Our Results</span>
      <h3>The numbers that keep us moving</h3>
    </div>

    <div class="results-container">
      <div class="results-content">
        <h1>5+</h1>
        <p>states visited</p>
      </div>

      <div class="results-content">
        <div class="results-content">
          <h1>20+</h1>
          <p>tonnes moved</p>
        </div>
      </div>

      <div class="results-content">
        <div class="results-content">
          <h1>10+</h1>
          <p>businesses empowered</p>
        </div>
      </div>

      <div class="results-content">
        <div class="results-content">
          <h1>500+</h1>
          <p>individuals</p>
        </div>
      </div>
    </div>
  </section> -->

  <section class="services-container">
    <div class="services-content">
      <span class="deli1">The Problems</span>
      <h3>Stop gambling with your logistics!</h3>
    </div>

    <div class="problems-container">
      <div class="problems-content">
        <div class="problem-image">
          <img src="/assets/logos/money.svg" alt="" />
        </div>
        <div class="problems-text">
          <h5>Paying Too Much?</h5>
          <p>
            Are you frustrated by expensive, hidden fees and a lack of
            transparent, optimized pricing?
          </p>
        </div>
      </div>

      <div class="problems-content">
        <div class="problem-image">
          <img src="/assets/logos/Wall Clock.svg" alt="" />
        </div>
        <div class="problems-text">
          <h5>Wasting Time?</h5>
          <p>
            Are you tired of inefficient, late drivers and unorganized platforms
            that complicate your day?
          </p>
        </div>
      </div>

      <div class="problems-content">
        <div class="problem-image">
          <img src="/assets/logos/Cloud.svg" alt="" />
        </div>
        <div class="problems-text">
          <h5>Feeling Anxious?</h5>
          <p>
            Are you stressed by the lack of security, poor tracking, and the
            inconvenience of finding the right vehicle?
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="services-container">
    <div class="services-content">
      <span class="deli1">Our Solution</span>
      <h3>We built our platform to solve your biggest frustrations</h3>
    </div>

    <div class="solution-container">
      <div class="solution-content">
        <div class="solution-image">
          <img src="/assets/logos/Gold Star.svg" alt="" />
        </div>
        <div class="solution-text">
          <h5>Seamless Booking</h5>
          <p>Book your rides without stress!</p>
        </div>
      </div>

      <div class="solution-content">
        <div class="solution-image">
          <img src="/assets/logos/Tag.svg" alt="" />
        </div>
        <div class="solution-text">
          <h5>Transparent Pricing</h5>
          <p>No hidden fees — get instant, upfront quotes you can trust.</p>
        </div>
      </div>

      <div class="solution-content">
        <div class="solution-image">
          <img src="/assets/logos/Location.svg" alt="" />
        </div>
        <div class="solution-text">
          <h5>Real-Time Tracking</h5>
          <p>See your vehicle’s live location and arrival time, anytime.</p>
        </div>
      </div>
    </div>

    <div class="solution-container">
      <div class="solution-content">
        <div class="solution-image">
          <img src="/assets/logos/Check.svg" alt="" />
        </div>
        <div class="solution-text">
          <h5>Vetted & Reliable Drivers</h5>
          <p>
            Get licensed, background-checked, and trained professional drivers
            for any ride.
          </p>
        </div>
      </div>

      <div class="solution-content">
        <div class="solution-image">
          <img src="/assets/logos/Clock Calendar.svg" alt="" />
        </div>
        <div class="solution-text">
          <h5>Flexible Scheduling</h5>
          <p>
            Book instantly or schedule for future dates — whatever fits your
            plan.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="services-container">
    <div class="services-content">
      <span class="deli1">How It Works</span>
      <h3>Get moving in 3 easy steps</h3>
    </div>

    <div class="steps-container">
      <div class="steps-content">
        <div class="steps-image">
          <img src="/assets/logos/1.svg" alt="" />
        </div>
        <div class="steps-text">
          <h5>Seamless Booking</h5>
          <p>Book your rides without stress on any device - web or mobile!</p>
        </div>
      </div>

      <div class="line"></div>

      <div class="steps-content">
        <div class="steps-image">
          <img src="/assets/logos/2.svg" alt="" />
        </div>
        <div class="steps-text">
          <h5>Transparent Pricing</h5>
          <p>No hidden fees — get instant, upfront quotes you can trust.</p>
        </div>
      </div>

      <div class="line"></div>

      <div class="steps-content">
        <div class="steps-image">
          <img src="/assets/logos/3.svg" alt="" />
        </div>
        <div class="steps-text">
          <h5>Real-Time Tracking</h5>
          <p>See your vehicle’s live location and arrival time, anytime.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="services-container">
    <div class="services-content">
      <span class="deli1">What You Get</span>
      <h3>Logistic that works for you!</h3>
    </div>

    <div class="logistic-container">
      <div class="logistic-image">
        <img src="/assets/logos/Lady-picture.svg" alt="" />
      </div>
      <div class="logistic-content">
        <div class="logistic-line"></div>
        <div class="logistic-text">
          <div><img src="/assets/logos/Vector.svg" alt="" /></div>
          <div>
            <h5>Book with Confidence</h5>
            <p>
              Our vetted drivers, real-time tracking, and secure payments mean
              you can finally stop worrying about logistics.
            </p>
          </div>
        </div>
        <div class="logistic-line"></div>
        <div class="logistic-text">
          <div><img src="/assets/logos/Vector-1.svg" alt="" /></div>
          <div>
            <h5>On-Demand & Scheduled</h5>
            <p>
              Need a bus next month or a truck right now? Our platform offers
              total flexibility for both instant and future bookings.
            </p>
          </div>
        </div>
        <div class="logistic-line"></div>
        <div class="logistic-text">
          <div><img src="/assets/logos/Vector-2.svg" alt="" /></div>
          <div>
            <h5>Secure Digital Payments</h5>
            <p>
              Pay securely for all services via bank transfer, mobile wallets,
              or cards, all in one place.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <TestimonialsMarquee />

  <section class="services-container">
    <div class="services-content">
      <span class="deli1">FAQs</span>
      <h3>Your Questions Answered</h3>
    </div>

    <div class="Questions-container">
      <div class="Questions-content" v-for="(faq, idx) in faqs" :key="idx">
        <div>
          <div class="logistic-line"></div>
          <div class="Questions-text">
            <div>
              <h5>{{ faq.q }}</h5>
              <p class="faq-answer" :class="{ open: open[idx] }">{{ faq.a }}</p>
            </div>
            <div
              class="faq-icon"
              role="button"
              :aria-expanded="open[idx] ? 'true' : 'false'"
            >
              <img
                v-if="open[idx]"
                src="/assets/logos/minus-circle.svg"
                alt="collapse"
              />
              <img v-else src="/assets/logos/plus-circle.svg" alt="expand" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="stress-container">
      <div class="stress-content">
        <h3>Stop Stressing. Start Moving!</h3>
        <p>
          Make your booking in less than 2 minutes and get a vetted driver
          today!
        </p>
        <div class="hero-buttons">
          <a class="btn" @click="bookNow()" style="cursor: pointer"
            >Book now
          </a>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted, watch } from "vue";

const bookNow = () => {
  window.open(
    "https://wa.me/+2347068105824?text=Hi%2C%20I%27d%20like%20to%20book%20a%20trip%20with%20Transplify",
    "_blank",
  );
};

const clientLogos = [
  {
    src: new URL("@/assets/logos/schneider.svg", import.meta.url).href,
    alt: "Schneider",
  },
  { src: new URL("@/assets/logos/ey.svg", import.meta.url).href, alt: "EY" },
  {
    src: new URL("@/assets/logos/omniretail.svg", import.meta.url).href,
    alt: "OmniRetail",
  },
  {
    src: new URL("@/assets/logos/Romson.svg", import.meta.url).href,
    alt: "Romson Oilfield Services",
  },
  {
    src: new URL("@/assets/logos/ikoko.svg", import.meta.url).href,
    alt: "Ikoko",
  },
  {
    src: new URL("@/assets/logos/regcompass.svg", import.meta.url).href,
    alt: "RegCompass",
  },
  {
    src: new URL("@/assets/logos/abode.svg", import.meta.url).href,
    alt: "Abode",
  },
  {
    src: new URL("@/assets/logos/TermiiLogo.svg", import.meta.url).href,
    alt: "Termii",
  },
];

const mobilityProducts = [
  {
    eyebrow: "For trip coordinators",
    title: "Trips",
    shortName: "Trips",
    description:
      "Smart booking and payment system for group transportation — seats, wallets, and fund reconciliation in one platform.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1280&h=720&fit=crop&auto=format&q=80",
    href: "/trips",
  },
];

// Redirect logged-in users to charter page
const _supabase = useSupabaseClient();
onMounted(async () => {
  const {
    data: { session },
  } = await _supabase.auth.getSession();
  if (session?.user) {
    navigateTo("/charter");
  }
});

const duration = 3000; // 3 seconds
const hasAnimated = ref(false);
const resultsSection = ref(null);

const results = ref([
  { target: 5, current: 0, label: "states visited" },
  { target: 20, current: 0, label: "tonnes moved" },
  { target: 10, current: 0, label: "businesses empowered" },
  { target: 500, current: 0, label: "individuals" },
]);

function animateCount(item) {
  const startTime = performance.now();

  function update(time) {
    const progress = Math.min((time - startTime) / duration, 1);
    item.current = Math.floor(progress * item.target);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

let observer;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !hasAnimated.value) {
        hasAnimated.value = true;
        results.value.forEach((item) => animateCount(item));
        observer.disconnect(); // run once
      }
    },
    {
      threshold: 0.3, // 30% visible
    },
  );

  if (resultsSection.value) {
    observer.observe(resultsSection.value);
  }
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
});

const words = [
  "Events!",
  "Weddings!",
  "Bulk Delivery!",
  "Retreats!",
  "Site Inspection!",
  "Interstate Logistics!",
  "Outings!",
  "Gatherings!",
  "Relocation!",
  "Work Commute!",
];

const index = ref(0);
const currentWord = ref(words[0]);
const animationClass = ref("");

function rotate() {
  animationClass.value = "slide-up-out";

  setTimeout(() => {
    index.value = (index.value + 1) % words.length;
    currentWord.value = words[index.value];

    animationClass.value = "slide-up-in";
  }, 400);
}

onMounted(() => {
  setInterval(rotate, 3000);
});

// Testimonials logic
// Resolve images with Vite so paths work both in dev and production
// const testimonials = [
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `I must say sincerely I was not expecting the driver as early as I saw him, the packing was smooth, the movement too was so smooth, no hurdle, no issue, and the offloading also, not to mention how I kept asking questions and raising demands, but yet quite warm in responding and patient. Thank you very much for your service`,
//     name: "Victor Chukwuemeke",
//     role: "Software Engineer",
//   },
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `How I stressed these guys ehn. I would be tired if it were me.`,
//     name: "Uduak",
//     role: "Romson Oilfield Services",
//   },
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `Transplify for the win! The arrival and departure times were right on point. AC to and ffrrrooo! I particularly like the exclusivity of the bus provided by the blinds. 100 over 10 service`,
//     name: "Busola Sofowora",
//     role: "Marketing Expert",
//   },
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `The services rendered by Transplify were excellent. The coaster bus arrived before the agreed time, both the interior and exteriors of the vehicle were very neat, and we were provided with premium comfort. I’d recommend Transplify over and over again, and I’ll definitely be back.`,
//     name: "Busola Sofowora",
//     role: "Marketing Expert",
//   },
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `We used Transplify to move our guests for our wedding. Everything went without a hitch. Their team was organized, flexible, and efficient - exactly what we needed. We’ll definitely use them again.`,
//     name: "Jeremiah Odugbose",
//     role: "Devops Engineer",
//   },
//   {
//     avatar: new URL("../../assets/logos/male-picture.svg", import.meta.url)
//       .href,
//     quote: `Using Transplify for personal travel has been a breeze. Booking is easy, vehicles are clean and well-maintained, and the drivers are always polite. I feel safe and comfortable every time I ride with them.`,
//     name: "Faith",
//     role: "Content Marketer",
//   },
// ];

// const testimonialIndex = ref(0);
// const currentTestimonial = computed(() => testimonials[testimonialIndex.value]);

// function prevTestimonial() {
//   testimonialIndex.value =
//     (testimonialIndex.value - 1 + testimonials.length) % testimonials.length;
// }

// function nextTestimonial() {
//   testimonialIndex.value = (testimonialIndex.value + 1) % testimonials.length;
// }

// let testimonialTimer = null;
// const testimonialPaused = ref(false);

// function startTestimonialTimer() {

//   if (testimonialTimer) clearInterval(testimonialTimer);
//   testimonialTimer = setInterval(nextTestimonial, 3000);
// }

// function pauseTestimonials() {
//   testimonialPaused.value = true;
//   if (testimonialTimer) {
//     clearInterval(testimonialTimer);
//     testimonialTimer = null;
//   }
// }

// function resumeTestimonials() {
//   if (!testimonialPaused.value) return;
//   testimonialPaused.value = false;
//   startTestimonialTimer();
// }

// onMounted(() => {
//   startTestimonialTimer();
// });

// onUnmounted(() => {
//   if (testimonialTimer) clearInterval(testimonialTimer);
// });

const serviceImages = [
  new URL("@/assets/logos/Charter Image-svg.svg", import.meta.url).href,
  new URL("@/assets/logos/charter-2.svg", import.meta.url).href,
];

const imageIndex = ref(0);
const imageFade = ref(true);

const currentServiceImage = computed(() => serviceImages[imageIndex.value]);

onMounted(() => {
  setInterval(() => {
    imageFade.value = false; // fade out

    setTimeout(() => {
      imageIndex.value = (imageIndex.value + 1) % serviceImages.length;
      imageFade.value = true; // fade in
    }, 600); // must match CSS fade duration
  }, 3000); // change image every 3 seconds
});

// Initialize testimonial marquee: duplicate list for seamless scrolling and set duration
onMounted(() => {
  try {
    const wrapper = document.querySelector(".infinite-scroll");
    if (!wrapper) return;
    const ul = wrapper.querySelector("ul");
    if (!ul) return;
    if (ul.dataset.marqueeInited) return;

    // Duplicate content once for seamless loop
    ul.innerHTML = ul.innerHTML + ul.innerHTML;
    ul.dataset.marqueeInited = "1";

    // Compute duration based on original content width (px) and a pixels-per-second speed
    setTimeout(() => {
      const items = Array.from(ul.querySelectorAll("li"));
      // consider original item count as half after duplication
      const originalCount = Math.max(1, items.length / 2);
      const originalItems = items.slice(0, originalCount);
      const totalWidth = originalItems.reduce(
        (acc, el) =>
          acc +
          el.offsetWidth +
          parseFloat(getComputedStyle(el).marginRight || 0),
        0,
      );
      const pxPerSecond = 80; // adjust for speed
      const duration = Math.max(18, Math.round(totalWidth / pxPerSecond));
      ul.style.setProperty("--scroll-duration", `${duration}s`);
      ul.classList.add("infinite-track");
    }, 80);
  } catch (e) {
    console.warn("Marquee init failed", e);
  }
});

const freightImages = [
  new URL("@/assets/logos/FreightFlow-svg.svg", import.meta.url).href,
  new URL("@/assets/logos/freightflow-2.svg", import.meta.url).href,
];

const freightIndex = ref(0);
const freightFade = ref(true);

const currentFreightImage = computed(() => freightImages[freightIndex.value]);

onMounted(() => {
  setInterval(() => {
    freightFade.value = false;

    setTimeout(() => {
      freightIndex.value = (freightIndex.value + 1) % freightImages.length;
      freightFade.value = true;
    }, 600);
  }, 3000);
});

const reserveImages = [
  new URL("@/assets/logos/Reverse-svg.svg", import.meta.url).href,
  new URL("@/assets/logos/reserve-2.svg", import.meta.url).href,
  new URL("@/assets/logos/reserve-3.svg", import.meta.url).href,
];

const reserveIndex = ref(0);
const reserveFade = ref(true);

const currentReserveImage = computed(() => reserveImages[reserveIndex.value]);

onMounted(() => {
  setInterval(() => {
    reserveFade.value = false; // fade out

    setTimeout(() => {
      reserveIndex.value = (reserveIndex.value + 1) % reserveImages.length;
      reserveFade.value = true; // fade in
    }, 600); // match CSS fade duration
  }, 3000); // every 3 seconds
});

// FAQs data and expand/collapse state
const faqs = ref([
  {
    q: "How are your drivers and vehicles vetted?",
    a: "All drivers undergo a background check and vehicle inspection to ensure they meet our safety and reliability standards.",
  },
  {
    q: "What makes Transplify different from other logistics companies in Lagos?",
    a: "Transplify offers vetted drivers, transparent pricing, and real-time tracking in one platform. You get instant quotes, reliable vehicles, and live updates — no haggling, no uncertainty.",
  },
  {
    q: "Does Transplify only handle movement of individuals?",
    a: "No. Transplify handles both people and goods, including bus charters, and truck bookings for household and business deliveries.",
  },
  {
    q: "Do you offer services for multi-day events?",
    a: "Yes, we offer all services to our customers depending on their requests.",
  },
]);

const open = ref(faqs.value.map(() => false));

function toggleFAQ(i) {
  open.value[i] = !open.value[i];
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Cabin:ital,wght@0,400..700;1,400..700&family=Fjalla+One&family=Lexend+Deca:wght@100..900&family=Manrope:wght@200..800&family=Nosifer&family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&family=Oleo+Script:wght@400;700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=VT323&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap");

:root {
  --primary-font-family: "Work Sans", sans-serif;
  --secondary-font-family: sans-serif;
}

.review_text,
.review_description h5 {
  color: #113768;
}
.hero-container {
  padding: 180px 120px 0;
  width: 100%;
  position: relative;
  background-position: center;
  background-size: contain;
  background-repeat: no-repeat;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-container::before {
  content: "";
  position: absolute;
  inset: 0;
  background-size: contain;
  background-repeat: no-repeat;
  opacity: 1;
  z-index: 0;
}
.lines::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.1),
      rgba(255, 255, 255, 0.1) 2px,
      transparent 1px,
      transparent 100%
    ),
    repeating-linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.1),
      rgba(255, 255, 255, 0.1) 2px,
      transparent 1px,
      transparent 60px
    );
  background-size: 150px 200px;
  pointer-events: none;
}

.hero-content {
  width: 91%;
  display: flex;
  align-items: center;
  gap: 40px;
  margin-top: 3rem;
}

.hero-content h1 {
  font-family: "Work Sans", sans-serif;
  font-weight: 600;
  font-size: 62px;
  color: #000000;
  letter-spacing: -1px;
}

.hero-content h1 span {
  color: #113768;
}

.rotating-test {
  display: inline-block;
  position: relative;
}

/* Word slides upward and disappears */
.slide-up-out {
  animation: slideUpOut 0.4s forwards ease;
}

/* New word comes from bottom upward */
.slide-up-in {
  animation: slideUpIn 0.4s forwards ease;
}

@keyframes slideUpOut {
  0% {
    opacity: 1;
    transform: translateY(0);
  }

  100% {
    opacity: 0;
    transform: translateY(-20px);
  }
}

@keyframes slideUpIn {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-content p {
  font-family: "General Sans Regular";
  width: 500px;
  font-weight: 500;
  font-size: 24px;
  line-height: 38px;
  color: #262626;
  letter-spacing: 0;
  margin-top: 30px;
}

.hero-text,
.hero-video {
  flex: 1 1 50%;
  max-width: 50%;
  box-sizing: border-box;
}

.hero-video {
  max-width: 45%;
}

.hero-text {
  width: auto;
  position: relative;
  z-index: 1;
  color: #fff;
}

.hero-video video {
  width: 100%;
  height: auto;
  border-radius: 20px;
  z-index: 30;
  position: relative;
}

.hero-buttons {
  margin-top: 40px;
}

.hero-buttons a {
  margin-right: 15px;
  display: inline-flex;
  gap: 8px;
}

.btn {
  background: #113768;
  color: #fff;
  padding: 12px 24px;
  border-radius: 32px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  font-weight: 400;
  box-shadow: -4px -5px 4px 0px #0000001a inset;
  font-family: "General Sans Semibold";
}

.hero-clients {
  margin-top: 80px;
  padding-bottom: 40px;
  z-index: 400;
  position: relative;
  width: 100%;
}

.hero-clients p {
  font-family: "Work Sans";
  font-size: 24px;
  font-weight: 400;
  color: #141414;
  letter-spacing: -1px;
  line-height: 31px;
  margin-bottom: 32px;
  text-align: center;
}

.btn:hover {
  background-color: #ef9137;
  color: white;
}

.services-container {
  padding: 80px 120px;
  width: 100%;
}

.services-container:nth-last-of-type(1) {
  background: linear-gradient(
    to right,
    #fbfcfd 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fffcf9 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(2) {
  background: linear-gradient(
    to right,
    #fffcf9 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fbfcfd 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(3) {
  background: linear-gradient(
    to right,
    #fbfcfd 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fffcf9 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(4) {
  background: linear-gradient(
    to right,
    #fffcf9 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fbfcfd 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(5) {
  background: linear-gradient(
    to right,
    #fbfcfd 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fffcf9 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(6) {
  background: linear-gradient(
    to right,
    #fffcf9 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fbfcfd 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(7) {
  background: linear-gradient(
    to right,
    #fbfcfd 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fffcf9 100%
  );
  overflow: hidden;
}

.services-container:nth-last-of-type(8) {
  background: linear-gradient(
    to right,
    #fffcf9 0%,
    #ffffff 50%,
    #ffffff 50%,
    #fbfcfd 100%
  );
  overflow: hidden;
}

.services-content {
  font-family: "General Sans Regular";
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 50px;
}

.deli1 {
  font-family: "General Sans Regular";
  background: #e7ebf0;
  color: #113768;
  padding: 12px 16px;
  border-radius: 35px;
  font-weight: 400;
  text-align: center;
}

.services-content h3 {
  font-family: "Work Sans", sans-serif;
  width: 50%;
  font-size: 40px;
  font-weight: 500;
  color: #000000;
  margin-top: 20px;
  line-height: 52px;
  letter-spacing: -1px;
}

.services-cards {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 100px;
}
.services-cards-image {
  position: relative;
  width: 50%;
}

.services-cards-image img {
  width: 100%;
  height: auto;
  border-radius: 24px;
  opacity: 0;
  transition: opacity 2s ease; /* smooth fade */
}

/* fade-in */
.services-cards-image img.fade {
  opacity: 1;
}
.services-cards-text h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 32px;
  font-weight: 500;
  color: #07172c;
  line-height: 28px;
}

.services-cards-text p {
  font-family: "General Sans Regular";
  width: 550px;
  font-size: 24px;
  font-weight: 400;
  color: #454545;
  line-height: 32px;
  margin: 40px 0;
}

.results-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.results-content {
  width: 23%;
  border-radius: 8px;
  padding: 100px 24px 20px;
  background: #e7ebf0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: flex-end;
  flex-grow: 1;
  height: 100%;
}

.results-content h1 {
  font-family: "Work Sans", sans-serif;
  font-weight: 600;
  font-style: bold;
  font-size: 48px;
  line-height: 52px;
  letter-spacing: -1px;
}

.results-content p {
  font-family: "General Sans Regular";
  font-weight: 600;
  font-style: bold;
  font-size: 24px;
  line-height: 20px;
  letter-spacing: -1px;
  margin: 0;
  color: #454545;
}

.problems-container {
  width: 100%;
  /* height: 320px; */
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
.problems-content {
  padding: 24px;
  line-height: 28px;
  background: #e7ebf0;
  border-radius: 24px;
  border: 3px solid #174c9266;
}
.problems-content h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: #07172c;
  line-height: 28px;
  letter-spacing: 0px;
  margin-bottom: 16px;
}
.problems-content p {
  font-family: "General Sans", sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: #454545;
  line-height: 28px;
  letter-spacing: 0px;
}
.problem-image {
  margin-bottom: 50px;
}
.problems-container > .problems-content:nth-last-of-type(2) {
  background: #fdf4eb;
  border: 3px solid #f7ba7f66;
}

.problems-container > .problems-content:nth-last-of-type(1) {
  background: #f5f5f5;
  border: 3px solid #174c9266;
}
.solution-container {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 20px;
  margin-bottom: 24px;
}

.solution-content {
  padding: 16px 20px;
  border-radius: 8px;
  background: #fcfcfc;
  border: none;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid #fcfcfc;
}

.solution-content h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: #07172c;
  line-height: 28px;
  letter-spacing: -1px;
  margin-bottom: 16px;
}

.solution-content p {
  font-family: "General Sans Regular";
  font-size: 18px;
  font-weight: 500;
  color: #454545;
  line-height: 28px;
  letter-spacing: -1px;
  text-align: center;
  width: 90%;
}

.solution-image {
  margin-bottom: 20px;
}

.solution-text {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.steps-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.steps-content {
  padding: 16px 20px;
  border-radius: 8px;
  background: transparent;
  border: none;
}

.steps-content h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: #07172c;
  line-height: 28px;
  letter-spacing: -1px;
  margin-bottom: 16px;
}

.steps-content p {
  font-family: "General Sans Regular";
  font-size: 18px;
  font-weight: 500;
  color: #454545;
  line-height: 28px;
  letter-spacing: -1px;
}

.steps-image {
  margin-bottom: 50px;
}

.line {
  width: 1.1px;
  height: 250px;
  background: linear-gradient(180deg, #f3f3f3 0%, #8c8c8c 50%, #f3f3f3 100%);
  border-radius: 10px;
}

.logistic-line {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, #f3f3f3 0%, #8c8c8c 50%, #f3f3f3 100%);
  border-radius: 10px;
}

.logistic-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50px;
  margin-bottom: 24px;
}

.logistic-text {
  display: flex;
  margin: 20px 0;
  gap: 45px;
  align-items: center;
  margin: 70px 0;
}

.logistic-text h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 32px;
  font-weight: 500;
  color: #07172c;
  line-height: 40px;
  letter-spacing: -1px;
}

.logistic-text p {
  font-family: "General Sans Regular";
  font-size: 20px;
  font-weight: 500;
  color: #454545;
  line-height: 28px;
  letter-spacing: 0;
}

@keyframes scroll-track {
  /* left-to-right - start offset at -50% (right half) and move to 0 */
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}

.infinite-scroll {
  width: 100%;
  height: auto; /* let content determine height */
  min-height: 240px; /* ensure space for image + text */
  overflow: hidden;
}

.infinite-scroll ul {
  display: flex;
  align-items: stretch; /* stretch items so each card fills vertically */
  overflow: hidden;
  position: relative;
  width: 200%; /* will hold duplicated content for seamless loop */
  gap: 20px;
  /* start offset so animation moves from -50% -> 0 for left-to-right scrolling */
  transform: translateX(-50%);
}

/* track animation: move entire ul from 0 -> -50% (half width) to loop seamlessly */
.infinite-scroll ul.infinite-track {
  animation: scroll-track var(--scroll-duration, 30s) linear infinite;
  will-change: transform;
}

.infinite-scroll li {
  position: relative; /* let li determine its own height */
  left: auto;
  width: auto;
  flex: 0 0 480px; /* fixed card width to keep readable layout */
  font-size: clamp(14px, 2vw, 18px);
  background: #fff;
  padding: 20px;
  border-radius: 24px;
  box-shadow:
    0 2px 3px rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(0, 0, 0, 0.06);
}

.Testimonials-h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #262626;
  line-height: 25px;
  letter-spacing: 1px;
}
.Testimonials-h5 :nth-child(2) {
  font-weight: 500;
  font-size: 18px;
}
.Testimonials-text {
  margin-top: 20px;
}
.Testimonials-text p {
  font-family: "General Sans Regular";
  font-size: 18px;
  font-weight: 400;
  color: #454545;
  line-height: 35px;
  letter-spacing: 0;
}
.Testimonials-image {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
}
.Testimonials-image img {
  width: 50px;
  border-radius: 99px;
}
.infinite-scroll li {
  list-style: none;
}
.review_text {
  font-weight: 400;
}
/*
.Testimonials-track{
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  overflow: hidden;
  background: rgba(14, 14, 16, 1);
  border: solid 1px rgba(28, 28, 33, 1);

}
.Testimonials-container {
  display: flex;
  justify-content: center;
  align-items: center;
}
.Testimonials-content {
  width: 100%;
  display: block;
  gap: 10px;
  overflow: hidden;
  height: 100%;
  position: relative;
  align-items: center;
  background: #fff;
  padding: 20px 20px;
  border-radius: 24px;
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.04),
    0 10px 20px rgba(0, 0, 0, 0.06);
}


.Testimonials-content :nth-child(1) {
  animation-delay: calc((30s / 6) * (7 - 1) * -1);
}

.Testimonials-content :nth-child(2) {
  animation-delay: calc((30s / 6) * (7 - 2) * -1);
}

.Testimonials-content :nth-child(3) {
  animation-delay: calc((30s / 6) * (7 - 3) * -1);
}

.Testimonials-content :nth-child(4) {
  animation-delay: calc((30s / 6) * (7 - 4) * -1);
}

.Testimonials-content :nth-child(5) {
  animation-delay: calc((30s / 6) * (7 - 5) * -1);
}

.Testimonials-content :nth-child(6) {
  animation-delay: calc((30s / 6) * (7 - 6) * -1);
}
.Testimonials-list{
  position: absolute;
  animation: scrollleft 30s linear infinite;
  left: 100%;
  width: 100%;
  font-size: clamp(14px, 2vw, 18px);
}

.Testimonials-h5 {
  font-family: "Work Sans", sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #262626;
  line-height: 40px;
  margin-top: 77px;
  letter-spacing: 1px;
}
.Testimonials-text {
  margin-top: 20px;
}
.Testimonials-text p {
    font-family: "General Sans Regular";
  font-size: 18px;
  font-weight: 400;
  color: #454545;
  line-height: 35px;
  letter-spacing: 0;
}
.Testimonials-image {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
.Testimonials-image img {
  width: 100px;
  border-radius: 99px;
}
.Testimonials-arrors {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  margin-top: 60px;
}

.Testimonials-arrors img {
  cursor: pointer;
  background: #f0f0f0;
  padding: 10px;
  border-radius: 12px;
  width: 48px;
} */

.Questions-content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.Questions-text {
  width: 800px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  margin-top: 21px;
}

.Questions-text h5 {
  font-family: "General Sans Regular";
  font-size: 20px;
  font-weight: 700;
  color: #141414;
  line-height: 40px;
  letter-spacing: 1px;
}

.Questions-text p {
  font-family: "General Sans Regular";
  font-size: 17px;
  font-weight: 400;
  color: #595959;
  line-height: 28px;
  letter-spacing: 0;
}

.Questions-text img {
  cursor: pointer;
  background: #f0f0f0;
  padding: 10px;
  border-radius: 12px;
}

.stress-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 100px 120px;
  padding: 50px 0;
  border-radius: 24px;
  background-image: url("assets/logos/Moon.svg");
  background-size: cover;
  background-position: center;
}

.stress-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 1000px;
  color: white;
}

.stress-content h3 {
  font-family: "Work Sans", sans-serif;
  font-size: 40px;
  font-weight: 500;
  color: #ffffff;
  margin-bottom: 40px;
  line-height: 52px;
  letter-spacing: -1px;
}

.stress-content p {
  font-family: "General Sans Regular";
  width: 559px;
  text-align: center;
  font-size: 24px;
  font-weight: 400;
  color: #fcfcfc;
  line-height: 28px;
  letter-spacing: 0;
}

.stress-btn {
  background: #ffffff;
  color: #113768;
  padding: 12px 24px;
  border-radius: 32px;
  text-decoration: none;
  transition: 0.3s ease-in-out;
  font-weight: 600;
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

@media (max-width: 1224px) {
  .hero-container {
    padding: 140px 12px;
    gap: 1rem;
  }

  .hero-content {
    width: 100%;
    gap: 0;
    margin-top: 2rem;
  }

  .hero-text,
  .hero-video {
    flex: 1 1 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .hero-content h1 {
    font-size: 50px;
    line-height: 66px;
  }

  .hero-content p {
    width: 400px;
    font-size: 18px;
    line-height: 28px;
  }

  .hero-text {
    width: 100%;
  }

  .hero-video video {
    width: 100%;
  }

  .services-container {
    padding: 140px 12px;
    gap: 1rem;
  }

  .services-cards-text p {
    width: 400px;
    font-size: 18px;
    margin: 20px 0;
  }

  .services-cards-image {
    width: 50%;
  }

  .line {
    width: 1.5px;
  }
  .results-container {
    gap: 16px;
  }
  .results-content {
    width: calc(50% - 16px);
    border-radius: 20px;
  }
  .results-content h1 {
    font-size: 40px;
    bottom: 34px;
    left: 18px;
  }
  .results-content p {
    font-size: 18px;
    bottom: 10px;
    left: 18px;
  }
  .deli1 {
    width: 15%;
  }

  .review_container {
    padding: 40px 12px;
  }
}

@media (max-width: 900px) {
  .hero-container {
    padding: 50px 12px;
    gap: 1rem;
  }

  .hero-content {
    width: 100%;
    flex-direction: column;
  }

  .hero-text,
  .hero-video {
    flex: 1 1 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .hero-content h1 {
    font-size: 80px;
    line-height: 96px;
  }

  .hero-content p {
    width: 400px;
    font-size: 18px;
    line-height: 28px;
  }

  .hero-text {
    width: 100%;
  }

  .hero-video video {
    width: 100%;
    margin-top: 30px;
  }

  .deli1 {
    width: 20%;
  }

  .services-container {
    padding: 50px 12px;
    gap: 1rem;
  }

  .services-cards {
    gap: 20px;
  }

  .results-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .results-content {
    width: 100%;
    height: 140px;
    margin-bottom: 12px;
  }
  .results-content h1 {
    font-size: 36px;
    bottom: 32px;
    left: 16px;
  }
  .results-content p {
    font-size: 16px;
    bottom: 8px;
    left: 16px;
  }

  .logistic-container {
    display: block;
  }

  .logistic-text {
    display: block;
    margin: 30px 0;
  }

  .logistic-text h5 {
    width: 100%;
    margin: 20px 0;
  }

  .logistic-text p {
    width: 100%;
  }

  .logistic-image img {
    width: 100%;
  }

  .Testimonials-content {
    display: block;
  }

  .Testimonials-text h5 {
    width: 100%;
    margin: 20px 0;
  }

  .Testimonials-text p {
    width: 100%;
  }

  .Testimonials-image img {
    width: 100px;
  }

  .Questions-text {
    width: 600px;
  }

  .line {
    width: 2.3px;
  }

  .stress-content {
    width: 100%;
  }

  .stress-container {
    margin: 100px 70px;
  }

  .stress-content h3 {
    font-size: 35px;
    text-align: center;
  }

  .stress-content p {
    font-size: 18px;
    width: 400px;
  }
}

@media (max-width: 700px) {
  .hero-container {
    padding: 50px 12px;
    gap: 1rem;
  }

  .hero-content {
    width: 100%;
    flex-direction: column;
  }

  .hero-text {
    width: 100%;
  }

  .hero-text,
  .hero-video {
    flex: 1 1 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .hero-video video {
    width: 100%;
    margin-top: 30px;
  }

  .hero-content h1 {
    font-size: 36px;
    line-height: 44px;
  }

  .hero-content p {
    width: 100%;
    font-size: 18px;
    line-height: 28px;
  }

  .hero-clients {
    margin-top: 80px;
  }

  .services-container {
    padding: 50px 12px;
    gap: 1rem;
  }

  .services-content h3 {
    width: 80%;
    font-size: 28px;
    font-weight: 500;
    color: #000000;
    line-height: 36px;
    letter-spacing: -1px;
  }

  .services-cards {
    flex-direction: column;
  }

  .deli1 {
    width: 40%;
  }

  .services-cards {
    display: block;
  }

  .services-cards-text {
    padding: 20px;
    background: #ffffff;
    box-shadow: 0px 5px 20px #0000000d;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  }

  .services-cards > .services-cards-text:nth-of-type(1) {
    box-shadow: 0px 1px 20px #0000000d;
    border-top-right-radius: 24px;
    border-top-left-radius: 24px;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .services-cards-text h5 {
    font-size: 30px;
    margin-top: 20px;
  }

  .services-cards-text p {
    width: 100%;
    font-size: 18px;
    margin: 20px 0;
  }

  .services-cards-image img {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  .services-cards > .services-cards-image:nth-of-type(2) img {
    border-top-right-radius: 0;
    border-top-left-radius: 0;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  }

  .services-cards-image {
    width: 100%;
  }

  .results-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
  .results-content {
  }
  .results-content h1 {
    font-size: 30px;
    bottom: 28px;
    left: 12px;
  }
  .results-content p {
    font-size: 14px;
    bottom: 8px;
    left: 12px;
  }

  .problems-container {
    flex-direction: column;
  }

  .solution-container {
    flex-direction: column;
  }

  .steps-container {
    flex-direction: column;
  }

  .line {
    width: 250px;
    height: 1px;
    background: linear-gradient(90deg, #f3f3f3 0%, #8c8c8c 50%, #f3f3f3 100%);
    border-radius: 10px;
  }

  .logistic-container {
    display: block;
  }

  .logistic-text {
    display: block;
    align-items: center;
    width: 100%;
    margin: 20px 0;
  }

  .logistic-text h5 {
    width: 100%;
    margin-top: 20px;
    font-size: 24px;
  }

  .logistic-text p {
    width: 100%;
    font-size: 18px;
    margin: 15px 0;
  }

  .logistic-image img {
    width: 100%;
  }

  .infinite-scroll ul {
    display: block;
  }

  .Testimonials-text h5 {
    width: 100%;
    font-size: 16px;
    line-height: 10px;
  }

  .Testimonials-text p {
    width: 100%;
    font-size: 18px;
    margin: 15px 0;
  }

  .Testimonials-image img {
    width: 100px;
  }

  .Questions-content {
    display: block;
  }

  .Questions-text {
    width: 100%;
    gap: 8px;
  }

  .Questions-text h5 {
    font-size: 16px;
    line-height: 28px;
  }

  .Questions-text p {
    font-size: 14px;
    line-height: 20px;
  }

  .stress-content {
    width: 100%;
  }

  .stress-container {
    margin: 100px 0;
  }

  .stress-content h3 {
    font-size: 32px;
    text-align: center;
  }

  .stress-content p {
    font-size: 16px;
    width: 300px;
  }

  .review_container {
    padding: 4rem 2rem;
  }

  .review_wrapper {
    display: block;
    white-space: initial;
    width: 100%;
  }
}

@media (min-width: 1200px) {
  .hero-container {
    padding: 120px 60px 0;
  }
}
</style>
