<template>
  <div class="cmp-page">
    <!-- Hero Section -->
    <section class="cmp-hero">
      <div class="cmp-hero-overlay"></div>
      <div class="cmp-hero-content">
        <span class="cmp-badge">Corporate Mobility Partner</span>
        <h1>Reliable Transport for <br />Your Workforce</h1>
        <p>
          From daily staff commutes to corporate retreats and client shuttles —
          we keep your team moving with comfortable, on-time fleet transport.
        </p>
        <div class="cmp-hero-buttons">
          <button class="cmp-btn-primary" @click="goToBooking">
            Book a Charter
          </button>
          <a class="cmp-btn-secondary" href="#solutions">Our Solutions</a>
        </div>
      </div>
    </section>

    <!-- Solutions -->
    <section id="solutions" class="cmp-section cmp-offerings">
      <div class="cmp-section-header">
        <span class="cmp-tag">Our Solutions</span>
        <h2>Corporate Transport, Simplified</h2>
        <p>
          We handle fleet logistics so your HR and operations teams don't have
          to.
        </p>
      </div>
      <div class="cmp-offerings-grid">
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h3>Daily Staff Commute</h3>
          <p>
            Scheduled morning and evening shuttles from pickup zones to your
            office. Reduce lateness and boost productivity.
          </p>
        </div>
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <h3>Fleet Variety</h3>
          <p>
            Coaster buses for large teams, Hiace for mid-size groups, Danfo
            shuttles for smaller units — pick what fits.
          </p>
        </div>
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h3>Corporate Retreats</h3>
          <p>
            Team bonding trips, off-sites, and conferences — we move your entire
            team door-to-door, hassle-free.
          </p>
        </div>
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3>Multi-Route Coverage</h3>
          <p>
            Multiple pickup points across the city. We design routes that
            minimize travel time for your staff.
          </p>
        </div>
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <h3>Live Tracking</h3>
          <p>
            Track every vehicle in real time. Give your team accurate ETAs and
            keep operations running smoothly.
          </p>
        </div>
        <div class="cmp-offering-card">
          <div class="cmp-offering-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef9137"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <h3>Invoiced Payments</h3>
          <p>
            Pay per trip or subscribe monthly. Get invoices, receipts, and usage
            reports for your finance team.
          </p>
        </div>
      </div>
    </section>

    <!-- Use Cases -->
    <section class="cmp-section cmp-cases">
      <div class="cmp-section-header">
        <span class="cmp-tag">Use Cases</span>
        <h2>Built for Every Corporate Need</h2>
        <p>
          Whether it's daily operations or one-off events, we have you covered.
        </p>
      </div>
      <div class="cmp-cases-grid">
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🏢</div>
          <h3>Office Commutes</h3>
          <p>Daily staff shuttles from residential zones to the office</p>
        </div>
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🏖️</div>
          <h3>Team Retreats</h3>
          <p>Off-site meetings, team bonding, and weekend getaways</p>
        </div>
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🎤</div>
          <h3>Conferences</h3>
          <p>Shuttle delegates between hotels, venues, and airports</p>
        </div>
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🏭</div>
          <h3>Factory & Site Transport</h3>
          <p>Move workers to remote sites, warehouses, and factories</p>
        </div>
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🤝</div>
          <h3>Client Shuttles</h3>
          <p>Impress clients with organized pickups from airports and hotels</p>
        </div>
        <div class="cmp-case-item">
          <div class="cmp-case-emoji">🎓</div>
          <h3>Training Programs</h3>
          <p>Transport staff to training centres, workshops, and seminars</p>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="cmp-section cmp-how">
      <div class="cmp-section-header">
        <span class="cmp-tag">How It Works</span>
        <h2>Get Your Team Moving in 4 Steps</h2>
      </div>
      <div class="cmp-steps">
        <div class="cmp-step">
          <div class="cmp-step-num">1</div>
          <div class="cmp-step-line"></div>
          <h3>Choose a Vehicle</h3>
          <p>Select the right bus type for your team size and trip type.</p>
        </div>
        <div class="cmp-step">
          <div class="cmp-step-num">2</div>
          <div class="cmp-step-line"></div>
          <h3>Set the Details</h3>
          <p>
            Enter pickup/drop-off locations, date, time, and number of vehicles.
          </p>
        </div>
        <div class="cmp-step">
          <div class="cmp-step-num">3</div>
          <div class="cmp-step-line"></div>
          <h3>Get an Estimate</h3>
          <p>See a transparent fare range. Confirm your booking instantly.</p>
        </div>
        <div class="cmp-step">
          <div class="cmp-step-num">4</div>
          <h3>Ride & Track</h3>
          <p>
            A vetted driver is assigned. Track the trip live and pay securely
            online.
          </p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cmp-section cmp-cta-section">
      <div class="cmp-cta-card">
        <h2>Ready to Streamline Your Corporate Transport?</h2>
        <p>
          Book a charter in minutes or talk to us about a tailored corporate
          plan.
        </p>
        <div class="cmp-cta-buttons">
          <button class="cmp-btn-primary" @click="goToBooking">
            Book a Charter
          </button>
          <a
            href="https://wa.me/+2347068105824?text=Hi%2C%20I'm%20interested%20in%20corporate%20mobility%20solutions"
            target="_blank"
            class="cmp-btn-whatsapp"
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
  navigateTo("/");
};
</script>

<style scoped>
.cmp-page {
  font-family: "Lato", sans-serif;
  color: #333;
  background: #fdf9f3;
}

/* Hero */
.cmp-hero {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0b2a56 0%, #113768 50%, #1a4f8a 100%);
  padding: 100px 24px 80px;
  overflow: hidden;
}

.cmp-hero-overlay {
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.cmp-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 700px;
}

.cmp-badge {
  display: inline-block;
  background: rgba(239, 145, 55, 0.15);
  color: #ef9137;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  padding: 6px 18px;
  border-radius: 20px;
  margin-bottom: 20px;
}

.cmp-hero-content h1 {
  font-family: "Lexend", sans-serif;
  color: white;
  font-size: 44px;
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 18px;
}

.cmp-hero-content p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 17px;
  line-height: 1.7;
  margin: 0 0 32px;
}

.cmp-hero-buttons {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Buttons */
.cmp-btn-primary {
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

.cmp-btn-primary:hover {
  background: #d47d2a;
  transform: translateY(-1px);
}

.cmp-btn-secondary {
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

.cmp-btn-secondary:hover {
  border-color: white;
  background: rgba(255, 255, 255, 0.1);
}

.cmp-btn-whatsapp {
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

.cmp-btn-whatsapp:hover {
  background: #1da851;
  transform: translateY(-1px);
}

/* Sections */
.cmp-section {
  padding: 80px 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.cmp-section-header {
  text-align: center;
  margin-bottom: 50px;
}

.cmp-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #ef9137;
  margin-bottom: 10px;
}

.cmp-section-header h2 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 12px;
}

.cmp-section-header p {
  color: #666;
  font-size: 16px;
  max-width: 550px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Offerings */
.cmp-offerings-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.cmp-offering-card {
  background: white;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.25s,
    box-shadow 0.25s;
}

.cmp-offering-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.cmp-offering-icon {
  width: 52px;
  height: 52px;
  background: #fff5eb;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.cmp-offering-card h3 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 8px;
}

.cmp-offering-card p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

/* Use Cases */
.cmp-cases {
  background: white;
  border-radius: 20px;
  max-width: 1100px;
  padding: 80px 40px;
}

.cmp-cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.cmp-case-item {
  text-align: center;
  padding: 28px 20px;
  background: #fdf9f3;
  border-radius: 14px;
  border: 1.5px solid #f0ebe3;
  transition:
    transform 0.25s,
    box-shadow 0.25s;
}

.cmp-case-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.cmp-case-emoji {
  font-size: 36px;
  margin-bottom: 12px;
}

.cmp-case-item h3 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 6px;
}

.cmp-case-item p {
  color: #888;
  font-size: 13px;
  margin: 0;
  line-height: 1.5;
}

/* Steps */
.cmp-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  position: relative;
}

.cmp-step {
  text-align: center;
  position: relative;
}

.cmp-step-num {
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

.cmp-step-line {
  position: absolute;
  top: 22px;
  left: calc(50% + 26px);
  width: calc(100% - 52px);
  height: 2px;
  background: #ddd;
  z-index: 1;
}

.cmp-step:last-child .cmp-step-line {
  display: none;
}

.cmp-step h3 {
  font-family: "Lexend", sans-serif;
  color: #113768;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 8px;
}

.cmp-step p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

/* CTA */
.cmp-cta-section {
  padding-bottom: 80px;
}

.cmp-cta-card {
  background: linear-gradient(135deg, #113768 0%, #1a4f8a 100%);
  border-radius: 20px;
  padding: 60px 40px;
  text-align: center;
}

.cmp-cta-card h2 {
  font-family: "Lexend", sans-serif;
  color: white;
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 12px;
}

.cmp-cta-card p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  margin: 0 0 28px;
  line-height: 1.6;
}

.cmp-cta-buttons {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 1200px) {
  .cmp-offerings-grid,
  .cmp-cases-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .cmp-steps {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }

  .cmp-step-line {
    display: none;
  }
}

@media (max-width: 700px) {
  .cmp-hero {
    min-height: 440px;
    padding: 80px 20px 60px;
  }

  .cmp-hero-content h1 {
    font-size: 28px;
  }

  .cmp-hero-content p {
    font-size: 15px;
  }

  .cmp-section {
    padding: 50px 16px;
  }

  .cmp-section-header h2 {
    font-size: 24px;
  }

  .cmp-offerings-grid,
  .cmp-cases-grid {
    grid-template-columns: 1fr;
  }

  .cmp-cases {
    padding: 50px 20px;
  }

  .cmp-steps {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cmp-hero-buttons,
  .cmp-cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .cmp-btn-primary,
  .cmp-btn-secondary,
  .cmp-btn-whatsapp {
    width: 100%;
    justify-content: center;
  }

  .cmp-cta-card {
    padding: 40px 20px;
  }

  .cmp-cta-card h2 {
    font-size: 24px;
  }
}
</style>
