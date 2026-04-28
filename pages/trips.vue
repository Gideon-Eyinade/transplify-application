<template>
  <div class="emp-page">
    <!-- Hero Section -->
    <GlobeHero
      :rotation-speed="0.004"
      wireframe-color="#113768"
      class="emp-globe-hero"
    >
      <div class="emp-hero-bg-fade"></div>
      <div class="emp-hero-dot-grid"></div>
      <div class="emp-hero-spotlight"></div>
      <div class="emp-hero-bg-glow emp-hero-bg-glow-a"></div>
      <div class="emp-hero-bg-glow emp-hero-bg-glow-b"></div>
      <div class="emp-hero-bg-glow emp-hero-bg-glow-c"></div>

      <div class="emp-hero-inner">
        <div class="emp-anim emp-anim-badge">
          <div class="emp-pill">
            <span class="emp-pill-dot emp-pill-dot-a"></span>
            <span class="emp-pill-text">Trips · Transplify</span>
            <span class="emp-pill-dot emp-pill-dot-b"></span>
          </div>
        </div>

        <h1 class="emp-hero-title emp-anim emp-anim-title">
          <span class="emp-hero-title-lead">The infrastructure for</span>
          <span class="emp-hero-title-accent">
            moving groups efficiently
            <span class="emp-hero-title-underline" aria-hidden="true"></span>
          </span>
        </h1>

        <div class="emp-anim emp-anim-desc">
          <p class="emp-hero-lead">
            A smart booking and payment system for
            <span class="emp-highlight">group transportation</span>
          </p>
          <p class="emp-hero-sub">
            Built for trip planners/coordinators and organisations that need to
            move people reliably — with automated payments, real-time seat
            tracking, and full fund visibility in one platform.
          </p>
        </div>

        <div class="emp-anim emp-anim-cta">
          <button class="emp-btn-primary emp-cta-primary" @click="goToBooking">
            <span class="emp-cta-shine"></span>
            <span class="emp-cta-label">Get Started</span>
            <svg
              class="emp-cta-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <a class="emp-btn-secondary emp-cta-ghost" href="#features">
            <svg
              class="emp-cta-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span>See How It Works</span>
          </a>
        </div>
      </div>
    </GlobeHero>

    <!-- Features / 4 Pillars (Bento) -->
    <section id="features" class="emp-section emp-bento-section">
      <div class="emp-section-header">
        <span class="emp-tag">Platform Features</span>
        <h2>Built for serious group transport</h2>
        <p>
          Four core systems working together so trip coordinators can focus on
          people, not logistics.
        </p>
      </div>

      <div class="emp-bento">
        <!-- Pillar 1: Smart Seat & Capacity -->
        <article class="emp-bento-card">
          <span class="emp-corner emp-corner-tl"></span>
          <span class="emp-corner emp-corner-tr"></span>
          <span class="emp-corner emp-corner-bl"></span>
          <span class="emp-corner emp-corner-br"></span>

          <div class="emp-bento-head">
            <span class="emp-bento-label">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
              </svg>
              Smart Seat &amp; Capacity Management
            </span>
            <p class="emp-bento-title">
              Real-time seat tracking, zero overbooking.
            </p>
          </div>

          <div class="emp-bento-visual emp-visual-seats" aria-hidden="true">
            <div class="emp-seat-grid">
              <span
                v-for="i in 32"
                :key="i"
                class="emp-seat"
                :class="seatStatus(i)"
              ></span>
            </div>
            <div class="emp-visual-fade"></div>
          </div>
        </article>

        <!-- Pillar 2: Automated Payment -->
        <article class="emp-bento-card">
          <span class="emp-corner emp-corner-tl"></span>
          <span class="emp-corner emp-corner-tr"></span>
          <span class="emp-corner emp-corner-bl"></span>
          <span class="emp-corner emp-corner-br"></span>

          <div class="emp-bento-head">
            <span class="emp-bento-label">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              Automated Payment System
            </span>
            <p class="emp-bento-title">Verified payment on every booking.</p>
          </div>

          <div class="emp-bento-visual emp-visual-pay" aria-hidden="true">
            <div class="emp-pay-row emp-pay-row-a">
              <span class="emp-pay-dot"></span>
              <span class="emp-pay-label">Booking #8241 · ₦12,500</span>
              <span class="emp-pay-chip emp-pay-chip-ok">verified</span>
            </div>
            <div class="emp-pay-row emp-pay-row-b">
              <span class="emp-pay-dot"></span>
              <span class="emp-pay-label">Booking #8242 · ₦12,500</span>
              <span class="emp-pay-chip emp-pay-chip-ok">verified</span>
            </div>
            <div class="emp-pay-row emp-pay-row-c">
              <span class="emp-pay-dot"></span>
              <span class="emp-pay-label">Booking #8243 · ₦12,500</span>
              <span class="emp-pay-chip emp-pay-chip-ok">verified</span>
            </div>
            <div class="emp-visual-fade"></div>
          </div>
        </article>

        <!-- Pillar 3: Wallet & Subscription -->
        <article class="emp-bento-card">
          <span class="emp-corner emp-corner-tl"></span>
          <span class="emp-corner emp-corner-tr"></span>
          <span class="emp-corner emp-corner-bl"></span>
          <span class="emp-corner emp-corner-br"></span>

          <div class="emp-bento-head">
            <span class="emp-bento-label">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
              Wallet &amp; Subscription Model
            </span>
            <p class="emp-bento-title">Fund once. Ride on a recurring plan.</p>
          </div>

          <div class="emp-bento-visual emp-visual-wallet" aria-hidden="true">
            <div class="emp-wallet-card">
              <span class="emp-wallet-label">Wallet Balance</span>
              <span class="emp-wallet-amount">₦ 145,000</span>
              <div class="emp-wallet-sub">
                <span class="emp-wallet-dot"></span>
                Subscribed · auto-deduct
              </div>
            </div>
            <div class="emp-visual-fade"></div>
          </div>
        </article>

        <!-- Pillar 4: Coordinator & Fund Management -->
        <article class="emp-bento-card">
          <span class="emp-corner emp-corner-tl"></span>
          <span class="emp-corner emp-corner-tr"></span>
          <span class="emp-corner emp-corner-bl"></span>
          <span class="emp-corner emp-corner-br"></span>

          <div class="emp-bento-head">
            <span class="emp-bento-label">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Coordinator &amp; Fund Management
            </span>
            <p class="emp-bento-title">Transparent funds. Clean audit trail.</p>
          </div>

          <div class="emp-bento-visual emp-visual-bars" aria-hidden="true">
            <div class="emp-bars">
              <span class="emp-bar" style="height: 40%"></span>
              <span class="emp-bar" style="height: 70%"></span>
              <span class="emp-bar" style="height: 55%"></span>
              <span class="emp-bar" style="height: 88%"></span>
              <span class="emp-bar" style="height: 62%"></span>
              <span class="emp-bar" style="height: 95%"></span>
            </div>
            <div class="emp-visual-fade"></div>
          </div>
        </article>

        <!-- Wide card: The flow -->
        <article class="emp-bento-card emp-bento-wide">
          <span class="emp-corner emp-corner-tl"></span>
          <span class="emp-corner emp-corner-tr"></span>
          <span class="emp-corner emp-corner-bl"></span>
          <span class="emp-corner emp-corner-br"></span>

          <p class="emp-bento-tagline">
            Fund once. Subscribe. Ride. Reconcile — all in one platform.
          </p>

          <div class="emp-flow">
            <div class="emp-flow-item">
              <div class="emp-flow-ring">
                <span class="emp-flow-dot emp-flow-border"></span>
                <span class="emp-flow-dot emp-flow-border"></span>
              </div>
              <span class="emp-flow-label">Fund</span>
            </div>
            <div class="emp-flow-item">
              <div class="emp-flow-ring">
                <span class="emp-flow-dot emp-flow-none"></span>
                <span class="emp-flow-dot emp-flow-primary"></span>
              </div>
              <span class="emp-flow-label">Subscribe</span>
            </div>
            <div class="emp-flow-item">
              <div class="emp-flow-ring">
                <span class="emp-flow-dot emp-flow-blue"></span>
                <span class="emp-flow-dot emp-flow-none"></span>
              </div>
              <span class="emp-flow-label">Ride</span>
            </div>
            <div class="emp-flow-item emp-flow-desktop">
              <div class="emp-flow-ring">
                <span class="emp-flow-dot emp-flow-primary"></span>
                <span class="emp-flow-dot emp-flow-none"></span>
              </div>
              <span class="emp-flow-label">Reconcile</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- How It Works -->
    <section id="how-it-works" class="emp-section emp-how">
      <div class="emp-section-header">
        <span class="emp-tag">How It Works</span>
        <h2>From setup to movement in 4 steps</h2>
        <p>
          Trip Coordinators get a platform. Passengers get a seamless ride.
          Everyone gets clarity.
        </p>
      </div>
      <div class="emp-steps">
        <div class="emp-step">
          <div class="emp-step-num">1</div>
          <div class="emp-step-line"></div>
          <h3>Trip Coordinator Creates a Trip</h3>
          <p>
            Set route, vehicle type, capacity, and schedule. The platform
            generates a shareable trip link instantly.
          </p>
        </div>
        <div class="emp-step">
          <div class="emp-step-num">2</div>
          <div class="emp-step-line"></div>
          <h3>Passengers Book &amp; Pay</h3>
          <p>
            Members register, fund their wallet, and subscribe to the bus. Seats
            are reserved and payment is verified automatically.
          </p>
        </div>
        <div class="emp-step">
          <div class="emp-step-num">3</div>
          <div class="emp-step-line"></div>
          <h3>Trips Run Automatically</h3>
          <p>
            Recurring subscriptions deduct from wallets on schedule — no
            re-booking, no reminders, no payment chasing.
          </p>
        </div>
        <div class="emp-step">
          <div class="emp-step-num">4</div>
          <h3>Coordinator Reconciles</h3>
          <p>
            Full fund breakdown available in the dashboard. Transparent per-trip
            records and a clean audit trail at all times.
          </p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="emp-section emp-cta-section">
      <div class="emp-cta-card">
        <h2>Ready to run group transport the right way?</h2>
        <p>
          Join the platform built for trip coordinators. Smart payments,
          real-time seats, and zero manual chaos.
        </p>
        <div class="emp-cta-buttons">
          <button class="emp-btn-primary" @click="goToBooking">
            Get Started
          </button>
          <a
            href="https://wa.me/+2347068105824?text=Hi%2C%20I'm%20interested%20in%20Event%20Mobility%20by%20Transplify"
            target="_blank"
            class="emp-btn-whatsapp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
              />
            </svg>
            Talk to Us
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const goToBooking = () => {
  navigateTo("/event/book/register");
};

const bookedSeats = new Set([
  1, 2, 3, 5, 6, 9, 10, 11, 13, 14, 17, 18, 21, 25, 26, 29,
]);
const seatStatus = (i: number): string => {
  if (bookedSeats.has(i)) return "emp-seat-booked";
  if (i % 7 === 0) return "emp-seat-hold";
  return "emp-seat-open";
};
</script>

<style scoped>
/* ===== General ===== */
.emp-page {
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fdf9f3;
}

/* ===== Hero (Globe) ===== */
.emp-globe-hero {
  background: linear-gradient(
    145deg,
    #e8eef7 0%,
    #f2f6fb 20%,
    #fdf9f3 50%,
    #fff8f0 75%,
    #f4f6f9 100%
  );
  min-height: 100vh;
}

/* Ambient background accents layered over the globe */
.emp-hero-bg-fade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(17, 55, 104, 0.04) 0%,
    transparent 30%,
    transparent 60%,
    rgba(253, 249, 243, 0.7) 100%
  );
  pointer-events: none;
}

/* Subtle dot-grid pattern */
.emp-hero-dot-grid {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-image: radial-gradient(
    circle,
    rgba(17, 55, 104, 0.12) 1px,
    transparent 1px
  );
  background-size: 36px 36px;
  mask-image: radial-gradient(
    ellipse 80% 70% at 50% 40%,
    rgba(0, 0, 0, 0.5) 20%,
    transparent 70%
  );
  -webkit-mask-image: radial-gradient(
    ellipse 80% 70% at 50% 40%,
    rgba(0, 0, 0, 0.5) 20%,
    transparent 70%
  );
}

/* Central radial spotlight */
.emp-hero-spotlight {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: radial-gradient(
    ellipse 60% 55% at 50% 38%,
    rgba(255, 255, 255, 0.65) 0%,
    transparent 70%
  );
}

.emp-hero-bg-glow {
  position: absolute;
  z-index: 1;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  animation: emp-pulse 4s ease-in-out infinite;
}

.emp-hero-bg-glow-a {
  top: 12%;
  left: 8%;
  width: 520px;
  height: 520px;
  background: rgba(17, 55, 104, 0.13);
}

.emp-hero-bg-glow-b {
  bottom: 12%;
  right: 8%;
  width: 360px;
  height: 360px;
  background: rgba(239, 145, 55, 0.14);
  animation-delay: 1.5s;
}

.emp-hero-bg-glow-c {
  top: 40%;
  right: 25%;
  width: 240px;
  height: 240px;
  background: rgba(17, 55, 104, 0.07);
  animation-delay: 3s;
  filter: blur(60px);
}

/* Content wrapper */
.emp-hero-inner {
  position: relative;
  z-index: 3;
  max-width: 960px;
  margin: 0 auto;
  padding: 48px 24px;
  margin-top: 80px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

/* Pill badge */
.emp-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    rgba(17, 55, 104, 0.08),
    rgba(17, 55, 104, 0.03),
    rgba(17, 55, 104, 0.08)
  );
  border: 1px solid rgba(17, 55, 104, 0.2);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(17, 55, 104, 0.08);
}

.emp-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #113768;
  animation: emp-ping 2s ease-in-out infinite;
}
.emp-pill-dot-b {
  animation-delay: 0.5s;
}

.emp-pill-text {
  font-size: 12px;
  font-weight: 700;
  color: #113768;
  text-transform: uppercase;
  letter-spacing: 0.14em;
}

/* Hero title */
.emp-hero-title {
  font-family: "Lexend", sans-serif;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 0.9;
  margin: 0;
  color: #113768;
  user-select: none;
}

.emp-hero-title-lead {
  display: block;
  font-weight: 300;
  color: rgba(17, 55, 104, 0.7);
  margin-bottom: 10px;
  font-size: clamp(32px, 6vw, 72px);
}

.emp-hero-title-accent {
  display: inline-block;
  position: relative;
  background: linear-gradient(
    135deg,
    #113768 0%,
    #1b4687 45%,
    rgba(17, 55, 104, 0.6) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: clamp(40px, 8vw, 96px);
  font-weight: 900;
}

.emp-hero-title-underline {
  position: absolute;
  bottom: -18px;
  left: 0;
  height: 12px;
  width: 0;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    #113768 0%,
    rgba(17, 55, 104, 0.7) 50%,
    transparent 100%
  );
  box-shadow: 0 8px 24px rgba(17, 55, 104, 0.35);
  animation: emp-underline 1.2s ease-out 1s forwards;
}

/* Description */
.emp-hero-lead {
  font-size: clamp(16px, 1.6vw, 22px);
  color: #4a5568;
  line-height: 1.55;
  font-weight: 500;
  margin: 0 0 12px;
  max-width: 720px;
}

.emp-highlight {
  color: #113768;
  font-weight: 600;
  background: linear-gradient(
    90deg,
    rgba(17, 55, 104, 0.12),
    rgba(17, 55, 104, 0.06)
  );
  padding: 3px 10px;
  border-radius: 6px;
}

.emp-hero-sub {
  font-size: clamp(14px, 1.2vw, 17px);
  color: #2d3748;
  line-height: 1.6;
  margin: 0 auto;
  max-width: 620px;
  font-weight: 500;
}

/* CTA buttons (hero-specific overrides) */
.emp-cta-primary {
  position: relative;
  padding: 16px 32px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(135deg, #113768 0%, #1b4687 100%);
  color: #fff;
  border: 1px solid rgba(17, 55, 104, 0.3);
  box-shadow: 0 12px 32px rgba(17, 55, 104, 0.25);
  overflow: hidden;
  transition:
    transform 0.4s,
    box-shadow 0.4s;
}

.emp-cta-primary:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow:
    0 20px 40px rgba(17, 55, 104, 0.35),
    0 0 25px rgba(17, 55, 104, 0.3);
  background: linear-gradient(135deg, #113768 0%, #1b4687 100%);
}

.emp-cta-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.25) 50%,
    transparent 100%
  );
  transition: left 0.8s;
}
.emp-cta-primary:hover .emp-cta-shine {
  left: 100%;
}

.emp-cta-label {
  position: relative;
  z-index: 1;
}

.emp-cta-icon {
  position: relative;
  z-index: 1;
  transition: transform 0.3s;
}
.emp-cta-primary:hover .emp-cta-icon {
  transform: translateX(6px);
}

.emp-cta-ghost {
  padding: 16px 32px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  color: #113768 !important;
  border: 2px solid #113768;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.4s;
  text-decoration: none;
}

.emp-cta-ghost:hover {
  transform: translateY(-2px) scale(1.02);
  background: rgba(255, 255, 255, 0.9);
  border-color: rgba(17, 55, 104, 0.5);
  box-shadow:
    0 15px 30px rgba(0, 0, 0, 0.1),
    0 0 15px rgba(17, 55, 104, 0.15);
}

.emp-cta-ghost:hover .emp-cta-icon {
  transform: scale(1.15) rotate(6deg);
}

/* Entrance animations */
.emp-anim {
  opacity: 0;
  transform: translateY(24px);
  animation: emp-rise 0.9s ease-out forwards;
}
.emp-anim-badge {
  animation-delay: 0.1s;
  transform: scale(0.92);
  animation-name: emp-pop;
}
.emp-anim-title {
  animation-delay: 0.3s;
}
.emp-anim-desc {
  animation-delay: 0.6s;
}
.emp-anim-cta {
  animation-delay: 0.9s;
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

@keyframes emp-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes emp-pop {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes emp-pulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}
@keyframes emp-ping {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.4);
    opacity: 0.5;
  }
}
@keyframes emp-underline {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

/* ===== Buttons ===== */
.emp-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 32px;
  background: #ef9137;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  text-decoration: none;
  transition:
    background 0.3s,
    transform 0.2s;
}

.emp-btn-primary:hover {
  background: #d47d2a;
  transform: translateY(-1px);
}

.emp-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  background: transparent;
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s;
}

.emp-btn-secondary:hover {
  border-color: white;
  background: rgba(255, 255, 255, 0.1);
}

.emp-btn-whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  background: #25d366;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  font-family: "Lexend", sans-serif;
  cursor: pointer;
  text-decoration: none;
  transition:
    background 0.3s,
    transform 0.2s;
}

.emp-btn-whatsapp:hover {
  background: #1da851;
  transform: translateY(-1px);
}

/* ===== Sections ===== */
.emp-section {
  padding: 80px 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.emp-section-header {
  text-align: center;
  margin-bottom: 50px;
}

.emp-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #ef9137;
  margin-bottom: 10px;
}

.emp-section-header h2 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 12px;
}

.emp-section-header p {
  color: #666;
  font-size: 16px;
  max-width: 550px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ===== Bento Feature Grid ===== */
.emp-bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.emp-bento-card {
  position: relative;
  background: #ffffff;
  border: 1px solid rgba(17, 55, 104, 0.08);
  border-radius: 0;
  padding: 0;
  overflow: hidden;
  transition:
    box-shadow 0.3s,
    transform 0.3s;
  display: flex;
  flex-direction: column;
}

.emp-bento-card:hover {
  box-shadow: 0 18px 48px rgba(17, 55, 104, 0.08);
  transform: translateY(-2px);
}

.emp-bento-wide {
  grid-column: 1 / -1;
  padding: 28px 24px;
  align-items: center;
  justify-content: center;
}

/* Corner decorators (inspired by the shadcn bento pattern) */
.emp-corner {
  position: absolute;
  width: 10px;
  height: 10px;
  border-color: #113768;
  z-index: 2;
}
.emp-corner-tl {
  top: -1px;
  left: -1px;
  border-top: 2px solid #113768;
  border-left: 2px solid #113768;
}
.emp-corner-tr {
  top: -1px;
  right: -1px;
  border-top: 2px solid #113768;
  border-right: 2px solid #113768;
}
.emp-corner-bl {
  bottom: -1px;
  left: -1px;
  border-bottom: 2px solid #113768;
  border-left: 2px solid #113768;
}
.emp-corner-br {
  bottom: -1px;
  right: -1px;
  border-bottom: 2px solid #113768;
  border-right: 2px solid #113768;
}

.emp-bento-head {
  padding: 28px 28px 16px;
}

.emp-bento-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.emp-bento-label svg {
  color: #ef9137;
}

.emp-bento-title {
  margin: 20px 0 0;
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
}

.emp-bento-visual {
  position: relative;
  margin-top: auto;
  padding: 8px 28px 28px;
  min-height: 180px;
  border-top: 1px dashed rgba(17, 55, 104, 0.15);
  overflow: hidden;
}

.emp-visual-fade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    125% 125% at 50% 0%,
    transparent 40%,
    rgba(253, 249, 243, 0.6) 75%,
    #ffffff 125%
  );
}

/* Seat grid (Pillar 1) */
.emp-seat-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 6px;
  padding: 20px 0;
}

.emp-seat {
  aspect-ratio: 1;
  border-radius: 4px;
  border: 1px solid rgba(17, 55, 104, 0.15);
}

.emp-seat-booked {
  background: #113768;
  border-color: #113768;
}

.emp-seat-hold {
  background: #ef9137;
  border-color: #ef9137;
  opacity: 0.85;
}

.emp-seat-open {
  background: #ffffff;
}

/* Payment rows (Pillar 2) */
.emp-visual-pay {
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
}

.emp-pay-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #fdf9f3;
  border: 1px solid rgba(17, 55, 104, 0.08);
  border-radius: 8px;
  font-size: 13px;
  color: #4a5568;
}

.emp-pay-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  flex-shrink: 0;
}

.emp-pay-label {
  flex: 1;
  font-weight: 500;
  color: #113768;
}

.emp-pay-chip {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 999px;
}

.emp-pay-chip-ok {
  background: rgba(34, 197, 94, 0.12);
  color: #15803d;
}

.emp-pay-row-c {
  opacity: 0.6;
}

/* Wallet card (Pillar 3) */
.emp-visual-wallet {
  display: flex;
  align-items: center;
  justify-content: center;
}

.emp-wallet-card {
  background: linear-gradient(135deg, #113768 0%, #1b4687 100%);
  color: #ffffff;
  border-radius: 12px;
  padding: 18px 20px;
  min-width: 240px;
  box-shadow: 0 12px 28px rgba(17, 55, 104, 0.2);
}

.emp-wallet-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.7);
}

.emp-wallet-amount {
  display: block;
  font-family: "Lexend", sans-serif;
  font-size: 28px;
  font-weight: 700;
  margin: 6px 0 10px;
}

.emp-wallet-sub {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(239, 145, 55, 0.18);
  color: #ef9137;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.emp-wallet-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ef9137;
}

/* Bars visual (Pillar 4) */
.emp-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  height: 140px;
  padding: 12px 0;
}

.emp-bar {
  flex: 1;
  background: linear-gradient(180deg, #113768 0%, rgba(17, 55, 104, 0.35) 100%);
  border-radius: 6px 6px 0 0;
  min-height: 18px;
}

.emp-bar:nth-child(even) {
  background: linear-gradient(
    180deg,
    #ef9137 0%,
    rgba(239, 145, 55, 0.35) 100%
  );
}

/* Wide flow card */
.emp-bento-tagline {
  margin: 12px auto 24px;
  max-width: 520px;
  font-family: "Lexend", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #113768;
  text-align: center;
  line-height: 1.4;
}

.emp-flow {
  display: flex;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
}

.emp-flow-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.emp-flow-ring {
  position: relative;
  display: flex;
  align-items: center;
  padding: 14px;
  background: linear-gradient(180deg, rgba(17, 55, 104, 0.18), transparent);
  border-radius: 16px;
}

.emp-flow-ring::before {
  content: "";
  position: absolute;
  inset: 1px;
  background: linear-gradient(180deg, #ffffff, rgba(253, 249, 243, 0.5));
  border-radius: 15px;
  z-index: 0;
}

.emp-flow-dot {
  position: relative;
  z-index: 1;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1.5px solid #113768;
}

.emp-flow-dot + .emp-flow-dot {
  margin-left: -10px;
}

.emp-flow-none {
  background: transparent;
}

.emp-flow-border {
  background: repeating-linear-gradient(
    -45deg,
    rgba(17, 55, 104, 0.3),
    rgba(17, 55, 104, 0.3) 1px,
    transparent 1px,
    transparent 4px
  );
}

.emp-flow-primary {
  background: repeating-linear-gradient(
    -45deg,
    #113768,
    #113768 1px,
    transparent 1px,
    transparent 4px
  );
}

.emp-flow-blue {
  border-color: #3b82f6;
  background: repeating-linear-gradient(
    -45deg,
    #3b82f6,
    #3b82f6 1px,
    transparent 1px,
    transparent 4px
  );
  z-index: 2;
}

.emp-flow-label {
  font-size: 13px;
  color: #6b7280;
  font-weight: 500;
}

/* ===== How It Works ===== */
.emp-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  position: relative;
}

.emp-step {
  text-align: center;
  position: relative;
}

.emp-step-num {
  width: 44px;
  height: 44px;
  background: #113768;
  color: white;
  font-family: "Lexend", sans-serif;
  font-size: 18px;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  position: relative;
  z-index: 2;
}

.emp-step-line {
  position: absolute;
  top: 22px;
  left: calc(50% + 26px);
  width: calc(100% - 52px);
  height: 2px;
  background: #ddd;
  z-index: 1;
}

.emp-step:last-child .emp-step-line {
  display: none;
}

.emp-step h3 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 8px;
}

.emp-step p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

/* ===== CTA Section ===== */
.emp-cta-section {
  padding-bottom: 80px;
}

.emp-cta-card {
  background: linear-gradient(135deg, #113768 0%, #1a4f8a 100%);
  border-radius: 20px;
  padding: 60px 40px;
  text-align: center;
}

.emp-cta-card h2 {
  font-family: "Lexend", sans-serif;
  color: white;
  font-size: 30px;
  font-weight: 700;
  margin: 0 0 12px;
}

.emp-cta-card p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  margin: 0 0 28px;
  line-height: 1.6;
}

.emp-cta-buttons {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ===== Responsive ===== */
@media (max-width: 1200px) {
  .emp-steps {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

  .emp-step-line {
    display: none;
  }
}

@media (max-width: 700px) {
  .emp-hero-inner {
    padding: 32px 20px;
    gap: 24px;
  }

  .emp-hero-bg-glow-a,
  .emp-hero-bg-glow-b {
    width: 240px;
    height: 240px;
    filter: blur(60px);
  }

  .emp-pill-text {
    font-size: 10px;
    letter-spacing: 0.12em;
  }

  .emp-hero-title-underline {
    bottom: -10px;
    height: 8px;
  }

  .emp-section {
    padding: 50px 16px;
  }

  .emp-section-header h2 {
    font-size: 24px;
  }

  .emp-bento {
    grid-template-columns: 1fr;
  }

  .emp-bento-title {
    font-size: 19px;
  }

  .emp-bento-tagline {
    font-size: 18px;
  }

  .emp-flow {
    gap: 16px;
  }

  .emp-flow-desktop {
    display: none;
  }

  .emp-steps {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .emp-anim-cta,
  .emp-cta-buttons {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 12px;
  }

  .emp-cta-primary,
  .emp-cta-ghost,
  .emp-btn-primary,
  .emp-btn-secondary,
  .emp-btn-whatsapp {
    width: 100%;
    justify-content: center;
  }

  .emp-cta-card {
    padding: 40px 20px;
  }

  .emp-cta-card h2 {
    font-size: 24px;
  }
}
</style>
