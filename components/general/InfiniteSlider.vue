<template>
  <div class="is-outer">
    <div
      ref="trackEl"
      class="is-track"
      :class="{ 'is-reverse': reverse }"
      :style="cssVars"
    >
      <div ref="setEl" class="is-set">
        <slot />
      </div>
      <!-- duplicate for seamless loop -->
      <div class="is-set" aria-hidden="true">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    gap?: number;
    speed?: number;
    reverse?: boolean;
  }>(),
  {
    gap: 42,
    speed: 40,
    reverse: false,
  }
);

const setEl = ref<HTMLElement | null>(null);
const setPx = ref(0);

onMounted(async () => {
  await nextTick();
  if (setEl.value) {
    setPx.value = setEl.value.scrollWidth;
  }
});

const duration = computed(() =>
  setPx.value > 0 ? Math.max(4, Math.round(setPx.value / props.speed)) : 20
);

const cssVars = computed(() => ({
  "--is-gap": `${props.gap}px`,
  "--is-set-px": `${setPx.value}px`,
  "--is-dur": `${duration.value}s`,
}));
</script>

<style scoped>
.is-outer {
  overflow: hidden;
}

.is-track {
  display: flex;
  width: max-content;
  animation: is-scroll var(--is-dur, 20s) linear infinite;
}

.is-track.is-reverse {
  animation-direction: reverse;
}

/* Pause cleanly on hover — no duration jump, no position reset */
.is-outer:hover .is-track {
  animation-play-state: paused;
}

.is-set {
  display: flex;
  align-items: center;
  gap: var(--is-gap, 42px);
  flex-shrink: 0;
  padding-right: var(--is-gap, 42px);
}

@keyframes is-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-1 * var(--is-set-px, 50%)));
  }
}
</style>
