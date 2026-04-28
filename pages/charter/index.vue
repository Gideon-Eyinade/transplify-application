<template>
  <div class="charter-page">
    <!-- Header -->
    <header class="charter-header">
      <button class="back-btn" @click="navigateTo('/')">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <h1 class="header-title">Charter</h1>
      <div class="header-spacer"></div>
    </header>

    <!-- Main Content -->
    <main class="charter-content">
      <!-- What's Charter About Section -->
      <section class="about-section">
        <h2 class="section-title">What's Charter About?</h2>
        <p class="section-description">
          Charter provides professional vehicles for weddings, events, corporate
          functions, religious gatherings, tourism, and more.
        </p>
      </section>

      <!-- Vehicles Section -->
      <section class="vehicles-section">
        <h2 class="section-title">Vehicles</h2>

        <div class="vehicles-grid">
          <!-- Vehicle Card - Coaster Bus -->
          <div
            class="vehicle-card"
            v-for="vehicle in vehicles"
            :key="vehicle.id"
          >
            <div class="vehicle-image-wrapper">
              <img
                :src="vehicle.image"
                :alt="vehicle.name"
                class="vehicle-image"
                style="width: 100%"
              />
            </div>

            <div class="vehicle-info">
              <div class="vehicle-details">
                <h3 class="vehicle-name">{{ vehicle.name }}</h3>
                <p class="vehicle-description">{{ vehicle.description }}</p>
                <div class="vehicle-price">
                  <span class="price-label">Starting from</span>
                  <span class="price-amount"
                    >₦{{ vehicle.price.toLocaleString() }}</span
                  >
                </div>
              </div>
              <div class="vehicle-actions">
                <button class="btn-book-now" @click="bookNow(vehicle.type)">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const user = useSupabaseUser();
if (user.value) {
  await navigateTo("/charter/my-bookings", { replace: true });
}

watch(user, (newUser) => {
  if (newUser) {
    navigateTo("/charter/my-bookings", { replace: true });
  }
});

const vehicles = ref([
  {
    id: 1,
    name: "Coaster Bus",
    description:
      "Spacious, reliable, and built for comfort, the Transplify Coaster Bus is the perfect choice for transporting medium to large groups. with seating for up to 30 passengers. It’s ideal for corporate events, staff shuttles, retreats, and long distance trips. Enjoy air conditioned comfort, ample legroom, and a smooth ride - all backed by Transplify’s commitment to safety and punctuality",
    price: 100000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770553853/transplify/Coaster_ejip8h.png",
    type: "coaster-bus",
  },
  {
    id: 2,
    name: "Hiace Bus",
    description:
      "Our Hiace bus provides a comfortable and spacious group travel experience. With a seating capacity of 14/15 passengers, these vehicles are suitable for corporate outings, team-building events, or family get-togethers. Make your journey enjoyable and memorable with our top-of-the-line Minibuses, ensuring comfort and convenience for all passenger",
    price: 80000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554139/transplify/Hiace_n3wj6g.png",
    type: "hiace-bus",
  },
  {
    id: 3,
    name: "Danfo Bus 18 Seater",
    description:
      "The Danfo Bus 18 Seater is ideal for medium-sized groups needing comfortable, affordable transport. With seating for 18 passengers, it is perfect for corporate events, school outings, religious gatherings, and social functions. Enjoy a smooth ride backed by Transplify's commitment to safety and punctuality.",
    price: 50000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    type: "danfo-bus-18",
  },
  {
    id: 4,
    name: "Danfo Bus 14 Seater",
    description:
      "Our Danfo Bus 14 Seater provides a comfortable and spacious group travel experience. With a seating capacity of 14 passengers, it is suitable for corporate outings, team-building events, or family get-togethers. Make your journey enjoyable and memorable with Transplify, ensuring comfort and convenience for all passengers.",
    price: 30000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    type: "danfo-bus",
  },
  {
    id: 5,
    name: "Danfo Bus 7 Seater (Korope) (Korope)",
    description:
      "The Danfo Bus 7 Seater (Korope), also known as the Korope, is our most compact and budget-friendly option. Perfect for small groups of up to 7 passengers, it is great for intimate trips, quick transfers, and short-distance travel. Reliable, affordable, and always on time.",
    price: 20000,
    image:
      "https://res.cloudinary.com/dgdteyucq/image/upload/v1770554259/transplify/Danfo_eoprg4.png",
    type: "danfo-bus-7",
  },
]);

const goBack = () => {
  router.back();
};

const seeMore = (vehicle) => {
  // Navigate to vehicle details page
  router.push(`/charter/${vehicle.name.toLowerCase().replace(/\s+/g, "-")}`);
};

const bookNow = (vehicleType) => {
  // Navigate to booking page
  router.push(`/charter/${vehicleType}`);
};
</script>

<style scoped>
/* Base Styles */
.charter-page {
  background-color: #ffffff;
  font-family: "Inter", "Lato", sans-serif;
  margin-top: 5rem;
}

/* Header Styles */
.charter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #ffffff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #113768;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.back-btn:hover {
  background-color: #f5f5f5;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
  color: #113768;
  margin: 0;
}

.header-spacer {
  width: 40px;
}

/* Main Content */
.charter-content {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* About Section */
.about-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 12px 0;
}

.section-description {
  font-size: 14px;
  line-height: 1.6;
  color: #000000;
  font-weight: 400;
  font-style: italic;
  margin: 0;
}

/* Vehicles Section */
.vehicles-section {
  margin-bottom: 40px;
}

.vehicles-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
}

/* Vehicle Card */
.vehicle-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.vehicle-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.vehicle-image-wrapper {
  width: 100%;
  height: 200px;
  background-color: #fdf9f3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.vehicle-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.vehicle-info {
  flex: 1;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.vehicle-details {
  flex: 1;
}

.vehicle-name {
  font-size: 16px;
  font-weight: 600;
  color: #113768;
  margin: 0 0 4px 0;
}

.vehicle-description {
  font-size: 12px;
  color: #000000cc;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.vehicle-price {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.price-label {
  font-size: 11px;
  color: #888888;
}

.price-amount {
  font-size: 16px;
  font-weight: 700;
  color: #ef9137;
}

.vehicle-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.btn-see-more,
.btn-book-now {
  flex: 1;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-see-more {
  background-color: transparent;
  border: 1px solid #113768;
  color: #113768;
}

.btn-see-more:hover {
  background-color: #113768;
  color: #ffffff;
}

.btn-book-now {
  background-color: #113768;
  border: none;
  color: #ffffff;
}

.btn-book-now:hover {
  background-color: #0d2a52;
}

/* Desktop Styles */
@media (min-width: 768px) {
  .charter-header {
    padding: 20px 40px;
  }

  .header-title {
    font-size: 24px;
    margin-top: 1rem;
  }

  .charter-content {
    padding: 40px;
  }

  .about-section {
    margin-bottom: 48px;
  }

  .section-title {
    font-size: 24px;
    margin: 0 0 12px 0;
  }

  .section-description {
    font-size: 16px;
    max-width: 600px;
  }

  .vehicles-grid {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .vehicle-image-wrapper {
    width: 100%;
    height: 250px;
    padding: 20px;
  }

  .vehicle-info {
    padding: 20px;
  }

  .vehicle-name {
    font-size: 20px;
    margin-bottom: 8px;
  }

  .vehicle-description {
    font-size: 14px;
    margin-bottom: 12px;
    display: block;
    -webkit-line-clamp: unset;
    overflow: visible;
  }

  .price-label {
    font-size: 12px;
  }

  .price-amount {
    font-size: 20px;
  }

  .vehicle-actions {
    margin-top: 16px;
    gap: 12px;
  }

  .btn-see-more,
  .btn-book-now {
    padding: 12px 24px;
    font-size: 14px;
  }
}

/* Large Desktop */
@media (min-width: 1024px) {
  .charter-content {
    padding: 60px 80px;
  }

  .vehicle-image-wrapper {
    height: 250px;
  }
}

/* Extra Large Desktop */
@media (min-width: 1440px) {
  .charter-content {
    padding: 60px 120px;
    max-width: 1400px;
  }
}
</style>
