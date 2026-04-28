<template>
  <section ref="containerRef" class="pz" :class="props.class">
    <div class="pz-sticky">
      <div class="pz-header" :style="{ opacity: headerOpacity }">
        <span class="pz-eyebrow-badge">Our Product</span>
        <h2 class="pz-heading">Infrastructure for moving people</h2>
        <p class="pz-subheading">
          A smart platform for coordinated, reliable, accountable group
          transport.
        </p>
        <span class="pz-scroll-hint">scroll ↓</span>
      </div>

      <div
        v-for="(product, i) in products"
        :key="i"
        class="pz-tile"
        :class="`pz-tile-pos-${i}`"
        :style="{ transform: `scale(${scales[i]})` }"
      >
        <div class="pz-card" @click="navigate(product.href)">
          <img :src="product.image" :alt="product.title" loading="lazy" />
          <div class="pz-card-overlay">
            <span class="pz-card-eyebrow">For Trips</span>
            <h3 class="pz-card-title">{{ product.title }}</h3>
            <p class="pz-card-description">{{ product.description }}</p>
            <span class="pz-card-cta">Explore {{ product.shortName }} →</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

interface Product {
  eyebrow: string;
  title: string;
  shortName: string;
  description: string;
  image: string;
  href: string;
}

interface Props {
  products: Product[];
  class?: string;
}

const props = withDefaults(defineProps<Props>(), { class: "" });

const containerRef = ref<HTMLElement | null>(null);
const progress = ref(0);

const scaleFactors = [4];

const scales = computed(() =>
  scaleFactors.map((f) => 1 + (f - 1) * progress.value),
);

const headerOpacity = computed(() => Math.max(0, 1 - progress.value * 2.5));

const onScroll = () => {
  const el = containerRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const scrollable = rect.height - window.innerHeight;
  if (scrollable <= 0) return;
  const scrolled = Math.max(0, -rect.top);
  progress.value = Math.min(1, scrolled / scrollable);
};

const navigate = (href: string) => {
  if (typeof window !== "undefined") {
    window.location.href = href;
  }
};

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});
</script>

<style scoped>
.pz {
  position: relative;
  height: 280vh;
  width: 100%;
  background: #fdf9f3;
}

.pz-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
}

.pz-header {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 5;
  padding: 0 24px;
  pointer-events: none;
  transition: opacity 0.1s linear;
  background: rgba(253, 249, 243, 0.72);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.pz-eyebrow-badge {
  display: inline-block;
  background: #eaf0ff;
  color: #113768;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 18px;
}

.pz-heading {
  font-family: "Lexend", sans-serif;
  font-size: clamp(32px, 5vw, 58px);
  font-weight: 800;
  color: #113768;
  margin: 0 0 14px;
  letter-spacing: -0.02em;
  line-height: 1.05;
  max-width: 900px;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
}

.pz-subheading {
  font-size: clamp(15px, 1.4vw, 18px);
  color: #1a2a40;
  max-width: 600px;
  margin: 0;
  line-height: 1.6;
  font-weight: 500;
}

.pz-scroll-hint {
  margin-top: 28px;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ef9137;
  font-weight: 700;
  animation: pz-bounce 1.8s ease-in-out infinite;
}

@keyframes pz-bounce {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.6;
  }
  50% {
    transform: translateY(6px);
    opacity: 1;
  }
}

.pz-tile {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}

.pz-tile-pos-0 > .pz-card {
  width: 28vw;
  height: 30vh;
}

.pz-tile-pos-1 {
  justify-content: flex-end;
  align-items: flex-start;
  padding-top: 10vh;
  padding-right: 8vw;
}

.pz-tile-pos-1 > .pz-card {
  width: 22vw;
  height: 24vh;
}

.pz-tile-pos-2 {
  justify-content: flex-start;
  align-items: flex-end;
  padding-bottom: 10vh;
  padding-left: 8vw;
}

.pz-tile-pos-2 > .pz-card {
  width: 24vw;
  height: 26vh;
}

.pz-card {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(17, 55, 104, 0.18);
  cursor: pointer;
  transition: box-shadow 0.3s;
}

.pz-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pz-card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 10% 8%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    transparent 45%,
    rgba(17, 55, 104, 0.82) 100%
  );
  color: #fff;
}

.pz-card-eyebrow {
  font-size: 0.75vw;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ef9137;
  opacity: 0.95;
  margin-bottom: 0.3vw;
}

.pz-card-title {
  font-family: "Lexend", sans-serif;
  font-size: 1.6vw;
  font-weight: 700;
  margin: 0 0 0.4vw;
  line-height: 1.1;
}

.pz-card-description {
  font-size: 0.85vw;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.88);
  margin: 0 0 0.6vw;
}

.pz-card-cta {
  font-size: 0.8vw;
  font-weight: 700;
  color: #ef9137;
  letter-spacing: 0.05em;
}

/* Tablet */
@media (max-width: 1024px) {
  .pz-tile-pos-0 > .pz-card {
    width: 50vw;
    height: 34vh;
  }
  .pz-tile-pos-1 > .pz-card {
    width: 42vw;
    height: 28vh;
  }
  .pz-tile-pos-2 > .pz-card {
    width: 46vw;
    height: 30vh;
  }

  .pz-card-title {
    font-size: 2.6vw;
  }
  .pz-card-description,
  .pz-card-cta,
  .pz-card-eyebrow {
    font-size: 1.4vw;
  }
}

/* Mobile: simpler stacked layout without parallax */
@media (max-width: 700px) {
  .pz {
    height: auto;
  }

  .pz-sticky {
    position: static;
    height: auto;
    padding: 60px 20px 40px;
  }

  .pz-header {
    position: static;
    padding: 0 0 32px;
    pointer-events: auto;
    opacity: 1 !important;
  }

  .pz-scroll-hint {
    display: none;
  }

  .pz-tile {
    position: static;
    width: 100%;
    height: auto;
    transform: none !important;
    margin-bottom: 18px;
    padding: 0 !important;
    justify-content: center !important;
    align-items: center !important;
  }

  .pz-tile > .pz-card {
    width: 100% !important;
    height: 240px !important;
  }

  .pz-card-title {
    font-size: 20px;
  }
  .pz-card-description {
    font-size: 14px;
  }
  .pz-card-cta,
  .pz-card-eyebrow {
    font-size: 12px;
  }
}
</style>
