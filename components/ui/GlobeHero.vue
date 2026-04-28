<template>
  <div class="globe-hero" :class="props.class">
    <div class="globe-hero-content">
      <slot />
    </div>
    <div class="globe-hero-canvas-wrap">
      <canvas ref="canvasEl" class="globe-hero-canvas"></canvas>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

interface Props {
  rotationSpeed?: number;
  globeRadius?: number;
  wireframeColor?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  rotationSpeed: 0.005,
  globeRadius: 1,
  wireframeColor: "#113768",
  class: "",
});

const canvasEl = ref<HTMLCanvasElement | null>(null);
let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let globeGroup: THREE.Group | null = null;
let frameId: number | null = null;
let resizeObserver: ResizeObserver | null = null;

const resize = () => {
  if (!renderer || !camera || !canvasEl.value) return;
  const parent = canvasEl.value.parentElement;
  if (!parent) return;
  const width = parent.clientWidth;
  const height = parent.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
};

const animate = () => {
  if (!globeGroup || !renderer || !scene || !camera) return;
  globeGroup.rotation.y += props.rotationSpeed;
  globeGroup.rotation.x += props.rotationSpeed * 0.3;
  globeGroup.rotation.z += props.rotationSpeed * 0.1;
  renderer.render(scene, camera);
  frameId = requestAnimationFrame(animate);
};

onMounted(() => {
  if (!canvasEl.value) return;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
  camera.position.set(0, 0, 3);

  renderer = new THREE.WebGLRenderer({
    canvas: canvasEl.value,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const point = new THREE.PointLight(0xffffff, 1);
  point.position.set(10, 10, 10);
  scene.add(point);

  globeGroup = new THREE.Group();
  const geometry = new THREE.SphereGeometry(props.globeRadius, 64, 64);
  const material = new THREE.MeshBasicMaterial({
    color: new THREE.Color(props.wireframeColor),
    transparent: true,
    opacity: 0.18,
    wireframe: true,
  });
  globeGroup.add(new THREE.Mesh(geometry, material));
  scene.add(globeGroup);

  resize();
  animate();

  resizeObserver = new ResizeObserver(resize);
  if (canvasEl.value.parentElement) {
    resizeObserver.observe(canvasEl.value.parentElement);
  }
});

onBeforeUnmount(() => {
  if (frameId !== null) cancelAnimationFrame(frameId);
  resizeObserver?.disconnect();
  if (globeGroup) {
    globeGroup.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat?.dispose();
    });
  }
  renderer?.dispose();
  renderer = null;
  scene = null;
  camera = null;
  globeGroup = null;
});
</script>

<style scoped>
.globe-hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: #fdf9f3;
  overflow: hidden;
}

.globe-hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.globe-hero-canvas-wrap {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.globe-hero-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
