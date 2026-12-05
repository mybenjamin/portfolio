<script setup lang="ts">
/**
 * Layered night-sky scene drawn in SVG: gradient sky, twinkling stars,
 * a glowing moon, a ringed planet and three ridges that move at
 * different speeds on scroll (parallax). Motion respects useMotion().
 */
const props = withDefaults(defineProps<{
  seed?: number
  hue?: number
  height?: number
  parallax?: boolean
  planet?: boolean
}>(), {
  seed: 7,
  hue: 28,
  height: 900,
  parallax: true,
  planet: true
})

const W = 1600
const H = computed(() => props.height)
const id = useId()
const stars = computed(() => makeStars(140, props.seed, W, H.value * 0.7))
const ridges = computed(() => [
  { d: ridgePath(props.seed + 1, W, H.value, H.value * 0.68, H.value * 0.16, 7), fill: `url(#${id}-r1)`, speed: 0.08 },
  { d: ridgePath(props.seed + 2, W, H.value, H.value * 0.8, H.value * 0.14, 9), fill: `url(#${id}-r2)`, speed: 0.16 },
  { d: ridgePath(props.seed + 3, W, H.value, H.value * 0.92, H.value * 0.1, 11), fill: 'var(--ui-bg)', speed: 0 }
])

const root = ref<HTMLElement>()
const { paused } = useMotion()
const scrollY = ref(0)
let frame = 0

function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    if (!root.value) return
    const top = root.value.getBoundingClientRect().top
    scrollY.value = Math.max(-top, 0)
  })
}

const reduce = ref(false)
onMounted(() => {
  reduce.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (props.parallax) window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

function shift(speed: number) {
  if (!props.parallax || paused.value || reduce.value) return undefined
  return { transform: `translateY(${(scrollY.value * speed).toFixed(1)}px)` }
}

const sky = computed(() => ({
  top: 'hsl(235 55% 6%)',
  mid: 'hsl(250 40% 15%)',
  low: `hsl(${props.hue} 50% 30%)`
}))
</script>

<template>
  <div
    ref="root"
    class="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <svg
      class="size-full"
      :viewBox="`0 0 ${W} ${H}`"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient
          :id="`${id}-sky`"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0"
            :stop-color="sky.top"
          />
          <stop
            offset="0.55"
            :stop-color="sky.mid"
          />
          <stop
            offset="1"
            :stop-color="sky.low"
          />
        </linearGradient>
        <radialGradient :id="`${id}-glow`">
          <stop
            offset="0"
            stop-color="#f4ecd8"
            stop-opacity="0.55"
          />
          <stop
            offset="1"
            stop-color="#f4ecd8"
            stop-opacity="0"
          />
        </radialGradient>
        <radialGradient
          :id="`${id}-moon`"
          cx="0.35"
          cy="0.35"
        >
          <stop
            offset="0"
            stop-color="#fffaf0"
          />
          <stop
            offset="1"
            stop-color="#e9dcc0"
          />
        </radialGradient>
        <linearGradient
          :id="`${id}-planet`"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0"
            :stop-color="`hsl(${hue + 160} 45% 55%)`"
          />
          <stop
            offset="1"
            :stop-color="`hsl(${hue + 200} 50% 22%)`"
          />
        </linearGradient>
        <linearGradient
          :id="`${id}-r1`"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0"
            :stop-color="'hsl(250 25% 23%)'"
          />
          <stop
            offset="1"
            :stop-color="'hsl(240 35% 12%)'"
          />
        </linearGradient>
        <linearGradient
          :id="`${id}-r2`"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0"
            :stop-color="'hsl(245 30% 15%)'"
          />
          <stop
            offset="1"
            :stop-color="'hsl(235 40% 8%)'"
          />
        </linearGradient>
      </defs>

      <rect
        :width="W"
        :height="H"
        :fill="`url(#${id}-sky)`"
      />

      <g :style="shift(0.35)">
        <circle
          v-for="s in stars"
          :key="s.id"
          class="twinkle"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          fill="#f4ecd8"
          :style="{ '--dur': s.dur, '--delay': s.delay }"
        />
      </g>

      <g :style="shift(0.25)">
        <circle
          cx="1220"
          :cy="H * 0.22"
          r="190"
          :fill="`url(#${id}-glow)`"
        />
        <circle
          cx="1220"
          :cy="H * 0.22"
          r="62"
          :fill="`url(#${id}-moon)`"
        />
      </g>

      <g
        v-if="planet"
        :style="shift(0.18)"
      >
        <g :transform="`translate(1430 ${H * 0.5}) rotate(-18)`">
          <ellipse
            rx="88"
            ry="16"
            fill="none"
            :stroke="`hsl(${hue + 20} 70% 75% / 0.55)`"
            stroke-width="3"
          />
          <circle
            r="40"
            :fill="`url(#${id}-planet)`"
          />
          <path
            d="M-88 0 A88 16 0 0 0 88 0"
            fill="none"
            :stroke="`hsl(${hue + 20} 70% 75% / 0.8)`"
            stroke-width="3"
          />
        </g>
      </g>

      <path
        v-for="(r, i) in ridges"
        :key="i"
        :d="r.d"
        :fill="r.fill"
        :style="shift(r.speed)"
      />
    </svg>
  </div>
</template>
