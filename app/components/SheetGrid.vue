<script setup lang="ts">
/**
 * The drafting sheet behind the whole site: a fine grid and a coarse grid,
 * fixed to the viewport, each sliding with the scroll at its own rate so the
 * sheet reads as two planes. Still when motion is paused.
 */
const sheet = ref<HTMLElement>()
const { paused } = useMotion()
let frame = 0

function update() {
  frame = 0
  const y = window.scrollY
  /* each grid only has to slide one cell before it repeats */
  sheet.value?.style.setProperty('--fine', ((y * 0.12) % 24).toFixed(2))
  sheet.value?.style.setProperty('--coarse', ((y * 0.4) % 120).toFixed(2))
}
function onScroll() {
  if (paused.value || frame) return
  frame = requestAnimationFrame(update)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div
    ref="sheet"
    class="as-sheet"
    aria-hidden="true"
  >
    <div class="as-sheet-layer as-sheet-fine" />
    <div class="as-sheet-layer as-sheet-coarse" />
  </div>
</template>

<style>
.as-sheet { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; }
.as-sheet-layer { position: absolute; inset: 0 0 -120px; }
.as-sheet-fine { background-image: linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px); background-size: 24px 24px; }
.as-sheet-coarse { background-image: linear-gradient(var(--color-grid-2) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid-2) 1px, transparent 1px); background-size: 120px 120px; }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-sheet-fine { transform: translate3d(0, calc(var(--fine, 0) * -1px), 0); }
  html:not(.motion-paused) .as-sheet-coarse { transform: translate3d(0, calc(var(--coarse, 0) * -1px), 0); }
}
.brand .as-sheet { display: none; }
</style>
