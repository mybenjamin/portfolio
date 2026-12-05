<script setup lang="ts">
/**
 * Layered painted valley at night (art in public/art, CC BY 4.0, credited
 * in the footer). Back to front: sky → slot (planets, glows) → far rocks →
 * pines → path → foreground bushes, each moving at its own scroll speed.
 * Layers are sized to the container width (container query units) and
 * bottom-aligned with the offsets of the original 2400×1920 composition;
 * `sink` pushes the whole landscape down by a fraction of its width.
 */
const props = withDefaults(defineProps<{
  eager?: boolean
  sink?: number
  minWidth?: number
  parallax?: boolean
}>(), {
  eager: false,
  sink: 0.18,
  minWidth: 1100,
  parallax: true
})

const layers = [
  { src: '/art/valley-far.webp', h: 1004, bottom: 620, speed: 0.22, cls: 'art-land' },
  { src: '/art/valley-mid.webp', h: 578, bottom: 430, speed: 0.15, cls: 'art-land' },
  { src: '/art/valley-near.webp', h: 788, bottom: 120, speed: 0.07, cls: 'art-land' },
  { src: '/art/valley-front.webp', h: 508, bottom: 0, speed: 0, cls: 'art-front' }
]

const root = ref<HTMLElement>()
const { shift } = useParallax(root, () => props.parallax)

const width = computed(() => `max(100cqw, ${props.minWidth}px)`)
function bottom(px: number) {
  return `calc(${width.value} * ${(px / 2400 - props.sink).toFixed(4)})`
}
</script>

<template>
  <div
    ref="root"
    class="pointer-events-none absolute inset-0 overflow-hidden bg-(--ui-bg) @container"
    aria-hidden="true"
  >
    <div
      class="absolute inset-0 will-change-transform"
      :style="shift(0.5)"
    >
      <img
        src="/art/sky-night.webp"
        width="2400"
        height="1200"
        alt=""
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
        class="art-sky size-full object-cover object-top"
      >
    </div>

    <slot />

    <div
      v-for="l in layers"
      :key="l.src"
      class="absolute inset-0 will-change-transform"
      :style="shift(l.speed)"
    >
      <img
        :src="l.src"
        width="2400"
        :height="l.h"
        alt=""
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager && l.speed === 0.22 ? 'high' : undefined"
        decoding="async"
        class="absolute left-1/2 h-auto max-w-none -translate-x-1/2"
        :class="l.cls"
        :style="{ width, bottom: bottom(l.bottom) }"
      >
    </div>

    <div class="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-b from-transparent to-(--ui-bg)" />
  </div>
</template>
