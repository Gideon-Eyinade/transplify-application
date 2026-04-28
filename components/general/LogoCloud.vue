<template>
  <div class="logo-cloud" v-bind="$attrs">
    <InfiniteSlider :gap="56" :speed="40" :reverse="false">
      <img
        v-for="logo in logos"
        :key="logo.alt"
        :src="logo.src"
        :alt="logo.alt"
        :width="logo.width"
        :height="logo.height"
        class="logo-cloud-img"
        loading="lazy"
        draggable="false"
      />
    </InfiniteSlider>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  logos: { src: string; alt: string; width?: number; height?: number }[];
}>();
</script>

<style scoped>
.logo-cloud {
  overflow: hidden;
  padding: 8px 0;
  /* Fade edges left → opaque → fade right */
  mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
}

.logo-cloud-img {
  height: 36px;
  width: auto;
  max-width: 120px;
  object-fit: contain;
  opacity: 0.75;
  pointer-events: none;
  user-select: none;
  transition: opacity 0.2s ease;
}

.logo-cloud-img:hover {
  opacity: 1;
}
</style>
