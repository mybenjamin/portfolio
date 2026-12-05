<script setup lang="ts">
/** A strip of small "worlds": tinted tiles with a planet or horizon, used as a section divider. */
const props = withDefaults(defineProps<{ count?: number, seed?: number, hue?: number }>(), {
  count: 8,
  seed: 3,
  hue: 28
})

const tiles = computed(() => {
  const rand = seeded(props.seed)
  return Array.from({ length: props.count }, (_, i) => {
    const h = 200 + Math.round(rand() * 150)
    return {
      id: i,
      bg: `linear-gradient(${Math.round(rand() * 360)}deg, hsl(${h} 45% 14%), hsl(${h + 30} 45% 28%))`,
      kind: rand() > 0.5 ? 'planet' : 'horizon',
      x: 30 + Math.round(rand() * 40),
      y: 25 + Math.round(rand() * 35),
      tint: `hsl(${rand() > 0.5 ? 32 : h + 150} 75% 72%)`
    }
  })
})
</script>

<template>
  <div
    class="grid grid-cols-4 gap-2 sm:grid-cols-8"
    aria-hidden="true"
  >
    <div
      v-for="t in tiles"
      :key="t.id"
      class="relative aspect-square overflow-hidden rounded-lg ring-1 ring-default"
      :style="{ background: t.bg }"
    >
      <span
        v-if="t.kind === 'planet'"
        class="absolute size-1/3 -translate-1/2 rounded-full opacity-90"
        :style="{ left: `${t.x}%`, top: `${t.y}%`, background: `radial-gradient(circle at 35% 35%, ${t.tint}, transparent 70%)` }"
      />
      <span
        v-else
        class="absolute inset-x-0 bottom-0 h-1/3 opacity-80"
        :style="{ background: `linear-gradient(transparent, ${t.tint}33)`, clipPath: 'polygon(0 40%, 30% 10%, 55% 45%, 80% 0, 100% 30%, 100% 100%, 0 100%)' }"
      />
    </div>
  </div>
</template>
