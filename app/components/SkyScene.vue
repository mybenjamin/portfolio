<script setup lang="ts">
/**
 * Layered, illustrated night-sky scene. Each layer is its own SVG (same
 * viewBox) so scroll parallax only moves composited layers:
 *   sky → milky way + stars → planet / moons → far rocks (arches or cliff)
 *   → mid ridge with warm rim light → near ridge fading into the page.
 * Everything is generated from a seed; motion respects useMotion() and
 * prefers-reduced-motion.
 */
export interface ScenePlanet {
  x: number
  y: number
  r: number
  kind?: 'gas' | 'rocky' | 'ocean'
  hue?: number
  ring?: boolean
  tilt?: number
}

const props = withDefaults(defineProps<{
  seed?: number
  hue?: number
  height?: number
  parallax?: boolean
  planets?: ScenePlanet[]
  horizon?: number
  ridges?: boolean
  milkyWay?: boolean
  shafts?: boolean
  arches?: boolean
  cliff?: boolean
  stars?: number
  fade?: boolean
  haze?: boolean
  sky?: boolean
  sparkles?: number
}>(), {
  seed: 7,
  hue: 32,
  height: 900,
  parallax: true,
  planets: () => [],
  horizon: 0.7,
  ridges: true,
  milkyWay: true,
  shafts: false,
  arches: false,
  cliff: false,
  stars: 160,
  fade: true,
  haze: true,
  sky: false,
  sparkles: 7
})

const W = 1600
const H = computed(() => props.height)
const id = useId()
const warm = computed(() => `hsl(${props.hue} 75% 68%)`)
// Where the rim light is strongest: under the biggest planet, else right of centre
const lightX = computed(() => {
  const big = [...props.planets].sort((a, b) => b.r - a.r)[0]
  return big ? Math.min(Math.max(big.x, 0.1), 0.9) : 0.65
})

const starList = computed(() => makeStars(props.stars, props.seed, W, H.value * props.horizon))
const sparkleList = computed(() => {
  const rand = seeded(props.seed + 77)
  return Array.from({ length: props.sparkles }, (_, i) => ({
    id: i,
    x: rand() * W,
    y: rand() * H.value * props.horizon * 0.8,
    s: 5 + rand() * 9,
    dur: `${(3 + rand() * 4).toFixed(1)}s`,
    delay: `${(rand() * 4).toFixed(1)}s`
  }))
})
// Dense dust of tiny stars along the milky way band
const dust = computed(() => {
  const rand = seeded(props.seed + 31)
  const y0 = H.value * 0.08
  const y1 = H.value * props.horizon * 0.65
  return Array.from({ length: props.milkyWay ? 220 : 0 }, (_, i) => {
    const t = rand()
    const spread = (rand() - 0.5) * (rand() * 130)
    return { id: i, x: t * W, y: y0 + (y1 - y0) * t + spread, r: +(0.3 + rand() * 0.6).toFixed(2), o: +(0.2 + rand() * 0.5).toFixed(2) }
  })
})

const ridgeLayers = computed(() => {
  if (!props.ridges) return []
  const h = H.value
  const b = h * props.horizon
  return [
    { pts: ridgePoints(props.seed + 1, W, b, h * 0.07, 18), from: 'hsl(26 9% 21%)', to: 'hsl(215 10% 8%)', rim: 0.35, speed: 0.1 },
    { pts: ridgePoints(props.seed + 2, W, b + h * 0.09, h * 0.08, 14), from: 'hsl(26 9% 16%)', to: 'hsl(210 10% 5%)', rim: 0.7, speed: 0.05 },
    { pts: ridgePoints(props.seed + 3, W, b + h * 0.19, h * 0.06, 12), from: 'hsl(26 8% 10%)', to: 'var(--ui-bg)', rim: 0.5, speed: 0 }
  ].map(l => ({ ...l, fill: ridgeFill(l.pts, h + 2), edge: linePath(l.pts) }))
})

const shaftList = computed(() => {
  if (!props.shafts) return []
  const rand = seeded(props.seed + 5)
  const h = H.value
  return Array.from({ length: 5 }, (_, i) => {
    const x = W * (0.45 + rand() * 0.45)
    const w = 30 + rand() * 70
    const lean = 120 + rand() * 160
    return { id: i, d: `M${x} ${h * 0.25} L${x + w} ${h * 0.25} L${x + w - lean + 120} ${h} L${x - lean} ${h} Z`, o: 0.05 + rand() * 0.08 }
  })
})

const archList = computed(() => {
  if (!props.arches) return []
  const h = H.value
  return [0.34, 0.58, 1].map((k, i) => {
    const cx = W * (0.6 + 0.07 * k)
    const w = 760 * k
    const ah = h * 0.6 * k
    const t = 46 * k + 14
    const base = h * 0.62 + h * 0.3 * k
    return {
      id: i,
      k,
      d: `M${cx - w / 2} ${base} A${w / 2} ${ah} 0 0 1 ${cx + w / 2} ${base} L${cx + w / 2 - t} ${base} A${w / 2 - t} ${ah - t} 0 0 0 ${cx - w / 2 + t} ${base} Z`,
      inner: `M${cx + w / 2 - t} ${base} A${w / 2 - t} ${ah - t} 0 0 0 ${cx - w / 2 + t} ${base}`
    }
  })
})

const cliffPath = computed(() => {
  if (!props.cliff) return ''
  const rand = seeded(props.seed + 13)
  const h = H.value
  let x = W * 0.56
  let d = `M${W + 20} -20 L${x} -20`
  for (let y = 0; y <= h + 40; y += 40 + rand() * 50) {
    x += (rand() - 0.55) * 90
    x = Math.min(Math.max(x, W * 0.46), W * 0.66)
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d} L${W + 20} ${h + 40} Z`
})
const cave = computed(() => ({ x: W * 0.8, y: H.value * 0.42 }))

/* ---------- parallax ---------- */
const root = ref<HTMLElement>()
const { shift } = useParallax(root, () => props.parallax)
</script>

<template>
  <div
    ref="root"
    class="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <!-- Static backdrop: page colour plus a warm haze toward the light -->
    <div
      class="absolute inset-0 bg-(--ui-bg)"
      :style="haze ? { backgroundImage: `radial-gradient(70% 60% at ${lightX * 100}% 65%, color-mix(in oklab, ${warm} 13%, transparent), transparent)` } : undefined"
    />

    <!-- Painted night sky (CC BY 4.0, see footer credits) -->
    <div
      v-if="sky"
      class="absolute inset-0 will-change-transform"
      :style="shift(0.5)"
    >
      <img
        src="/art/sky-night.webp"
        width="2400"
        height="1200"
        alt=""
        loading="lazy"
        decoding="async"
        class="art-sky size-full object-cover"
      >
    </div>

    <!-- Milky way and stars -->
    <div
      class="absolute inset-0 will-change-transform"
      :style="shift(0.45)"
    >
      <svg
        class="size-full"
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <radialGradient :id="`${id}-band`">
            <stop
              offset="0"
              stop-color="#e8e0ff"
              stop-opacity="0.22"
            />
            <stop
              offset="0.5"
              stop-color="#9a8fc9"
              stop-opacity="0.07"
            />
            <stop
              offset="1"
              stop-color="#9a8fc9"
              stop-opacity="0"
            />
          </radialGradient>
          <filter :id="`${id}-soft`">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <filter :id="`${id}-bloom`">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <ellipse
          v-if="milkyWay"
          :cx="W * 0.5"
          :cy="H * horizon * 0.38"
          :rx="W * 0.62"
          :ry="H * 0.09"
          :transform="`rotate(18 ${W * 0.5} ${H * horizon * 0.38})`"
          :fill="`url(#${id}-band)`"
          :filter="`url(#${id}-soft)`"
        />
        <circle
          v-for="d in dust"
          :key="`d${d.id}`"
          :cx="d.x"
          :cy="d.y"
          :r="d.r"
          fill="#f5ead6"
          :opacity="d.o"
        />
        <circle
          v-for="s in starList"
          :key="s.id"
          class="twinkle"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          fill="#fffaf1"
          :style="{ '--dur': s.dur, '--delay': s.delay, 'opacity': s.o }"
        />
        <g
          v-for="s in sparkleList"
          :key="`s${s.id}`"
          :transform="`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`"
        >
          <g
            class="twinkle"
            :style="{ '--dur': s.dur, '--delay': s.delay }"
          >
            <circle
              :r="s.s * 0.5"
              fill="#fffaf1"
              opacity="0.35"
              :filter="`url(#${id}-bloom)`"
            />
            <path
              :d="sparklePath(s.s)"
              fill="#fffaf1"
            />
          </g>
        </g>
      </svg>
    </div>

    <!-- Planets and moons -->
    <div
      v-if="planets.length"
      class="absolute inset-0 will-change-transform"
      :style="shift(0.3)"
    >
      <svg
        class="size-full"
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="xMidYMax slice"
      >
        <PlanetOrb
          v-for="(p, i) in planets"
          :key="i"
          :x="p.x * W - p.r * 2"
          :y="p.y * H - p.r * 2"
          :width="p.r * 4"
          :height="p.r * 4"
          :kind="p.kind ?? 'gas'"
          :hue="p.hue ?? hue"
          :ring="p.ring"
          :tilt="p.tilt"
          :seed="seed + i * 7"
        />
      </svg>
    </div>

    <!-- Far rock: arches or a cliff wall -->
    <div
      v-if="arches || cliff || shafts"
      class="absolute inset-0 will-change-transform"
      :style="shift(0.15)"
    >
      <svg
        class="size-full"
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient
            :id="`${id}-rock`"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop
              offset="0"
              stop-color="hsl(28 12% 30%)"
            />
            <stop
              offset="0.45"
              stop-color="hsl(215 7% 15%)"
            />
            <stop
              offset="1"
              stop-color="hsl(215 10% 6%)"
            />
          </linearGradient>
          <linearGradient
            :id="`${id}-shaft`"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0"
              :stop-color="warm"
              stop-opacity="0"
            />
            <stop
              offset="0.4"
              :stop-color="warm"
              stop-opacity="1"
            />
            <stop
              offset="1"
              :stop-color="warm"
              stop-opacity="0"
            />
          </linearGradient>
          <radialGradient :id="`${id}-cave`">
            <stop
              offset="0"
              stop-color="#ffd9a0"
              stop-opacity="0.95"
            />
            <stop
              offset="0.35"
              :stop-color="warm"
              stop-opacity="0.55"
            />
            <stop
              offset="1"
              :stop-color="warm"
              stop-opacity="0"
            />
          </radialGradient>
          <filter
            :id="`${id}-rough`"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.045"
              numOctaves="5"
              :seed="seed"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="30"
              result="shape"
            />
            <feDiffuseLighting
              in="noise"
              surfaceScale="7"
              diffuseConstant="0.95"
              lighting-color="#cdbda6"
              result="light"
            >
              <feDistantLight
                azimuth="200"
                elevation="34"
              />
            </feDiffuseLighting>
            <feComposite
              in="light"
              in2="shape"
              operator="in"
              result="lit"
            />
            <feBlend
              in="lit"
              in2="shape"
              mode="multiply"
            />
          </filter>
          <filter :id="`${id}-blur`">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path
          v-for="s in shaftList"
          :key="`sh${s.id}`"
          :d="s.d"
          :fill="`url(#${id}-shaft)`"
          :opacity="s.o"
          :filter="`url(#${id}-blur)`"
        />
        <g
          v-if="arches"
          :filter="`url(#${id}-rough)`"
        >
          <g
            v-for="a in archList"
            :key="a.id"
          >
            <path
              :d="a.d"
              :fill="`url(#${id}-rock)`"
              :opacity="0.55 + a.k * 0.45"
            />
            <path
              :d="a.inner"
              fill="none"
              :stroke="warm"
              :stroke-width="2 + a.k * 2"
              :opacity="0.5"
            />
          </g>
        </g>
        <g v-if="cliff">
          <ellipse
            :cx="cave.x"
            :cy="cave.y"
            rx="320"
            ry="220"
            :fill="`url(#${id}-cave)`"
            opacity="0.35"
          />
          <path
            :d="cliffPath"
            :fill="`url(#${id}-rock)`"
            :filter="`url(#${id}-rough)`"
          />
          <ellipse
            :cx="cave.x"
            :cy="cave.y"
            rx="170"
            ry="95"
            fill="hsl(215 12% 4%)"
            :filter="`url(#${id}-rough)`"
          />
          <ellipse
            :cx="cave.x"
            :cy="cave.y + 40"
            rx="150"
            ry="60"
            :fill="`url(#${id}-cave)`"
          />
          <path
            v-for="k in 4"
            :key="`ledge${k}`"
            :d="`M${W * 0.58 + k * 30} ${H * (0.12 + k * 0.19)} q 220 -60 420 ${-20 - k * 10}`"
            fill="none"
            :stroke="warm"
            stroke-width="3"
            opacity="0.28"
            :filter="`url(#${id}-rough)`"
          />
        </g>
      </svg>
    </div>

    <!-- Ridges with rim light -->
    <div
      v-for="(r, i) in ridgeLayers"
      :key="`r${i}`"
      class="absolute inset-0 will-change-transform"
      :style="shift(r.speed)"
    >
      <svg
        class="size-full"
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient
            :id="`${id}-g${i}`"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0"
              :stop-color="r.from"
            />
            <stop
              offset="0.6"
              :stop-color="r.to"
            />
          </linearGradient>
          <linearGradient
            :id="`${id}-rim${i}`"
            gradientUnits="userSpaceOnUse"
            x1="0"
            :x2="W"
            y1="0"
            y2="0"
          >
            <stop
              offset="0"
              stop-color="#ffe2b8"
              stop-opacity="0.08"
            />
            <stop
              :offset="lightX"
              stop-color="#ffe2b8"
              stop-opacity="1"
            />
            <stop
              offset="1"
              stop-color="#ffe2b8"
              stop-opacity="0.15"
            />
          </linearGradient>
          <filter :id="`${id}-glow${i}`">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter
            :id="`${id}-rock${i}`"
            x="-5%"
            y="-20%"
            width="110%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.03 0.08"
              numOctaves="4"
              :seed="seed + i"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="10"
              result="shape"
            />
            <feDiffuseLighting
              in="noise"
              surfaceScale="5"
              diffuseConstant="1.25"
              lighting-color="#ffe6c4"
              result="light"
            >
              <feDistantLight
                azimuth="215"
                elevation="40"
              />
            </feDiffuseLighting>
            <feComposite
              in="light"
              in2="shape"
              operator="in"
              result="lit"
            />
            <feBlend
              in="lit"
              in2="shape"
              mode="multiply"
            />
          </filter>
        </defs>
        <g :filter="`url(#${id}-rock${i})`">
          <path
            :d="r.fill"
            :fill="`url(#${id}-g${i})`"
          />
          <path
            :d="r.edge"
            fill="none"
            :stroke="warm"
            stroke-width="6"
            :opacity="r.rim * 0.5"
            :filter="`url(#${id}-glow${i})`"
          />
          <path
            :d="r.edge"
            fill="none"
            :stroke="`url(#${id}-rim${i})`"
            stroke-width="1.4"
            :opacity="r.rim"
          />
        </g>
      </svg>
    </div>

    <div
      v-if="fade"
      class="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-(--ui-bg)"
    />
  </div>
</template>
