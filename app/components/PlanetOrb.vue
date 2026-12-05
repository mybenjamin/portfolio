<script setup lang="ts">
/**
 * A single painted-looking planet drawn in SVG: turbulent bands (gas),
 * cratered rock, or cloudy ocean, lit from the upper left with a soft
 * atmosphere and an optional ring. Scales to whatever box it is given.
 */
const props = withDefaults(defineProps<{
  kind?: 'gas' | 'rocky' | 'ocean'
  hue?: number
  seed?: number
  ring?: boolean
  tilt?: number
  glow?: number
}>(), {
  kind: 'gas',
  hue: 30,
  seed: 3,
  ring: false,
  tilt: -12,
  glow: 0.35
})

const id = useId()

// Painterly palette (light %, saturation %) for gas giants; oceans get pale cloud streaks
const GAS = [[84, 45], [74, 55], [64, 62], [54, 60], [44, 55], [34, 45]] as const

const bands = computed(() => {
  const rand = seeded(props.seed)
  const out: { y: number, h: number, fill: string, o: number }[] = []
  let y = -120
  while (y < 120) {
    const h = 3 + rand() * rand() * 22
    const hue = props.hue + (rand() - 0.5) * 18
    let fill: string
    let o: number
    if (props.kind === 'ocean') {
      fill = `hsl(${props.hue} 25% ${(78 + rand() * 18).toFixed(0)}%)`
      o = rand() > 0.45 ? 0.1 + rand() * 0.5 : 0
    } else {
      const [l, sat] = GAS[Math.floor(rand() * GAS.length)]!
      fill = `hsl(${hue.toFixed(0)} ${sat}% ${l}%)`
      o = 0.6 + rand() * 0.4
    }
    out.push({ y, h, fill, o })
    y += h
  }
  return out
})

const craters = computed(() => {
  const rand = seeded(props.seed + 9)
  return Array.from({ length: props.kind === 'rocky' ? 26 : 0 }, (_, i) => {
    const a = rand() * Math.PI * 2
    const d = Math.sqrt(rand()) * 92
    // rounded so server and client agree on trig output
    return { id: i, x: +(Math.cos(a) * d).toFixed(2), y: +(Math.sin(a) * d).toFixed(2), r: +(2 + rand() * rand() * 16).toFixed(2) }
  })
})

const base = computed(() => {
  if (props.kind === 'rocky') return [`hsl(${props.hue} 8% 62%)`, `hsl(${props.hue} 10% 30%)`]
  if (props.kind === 'ocean') return [`hsl(${props.hue} 45% 55%)`, `hsl(${props.hue + 10} 55% 22%)`]
  return [`hsl(${props.hue} 62% 66%)`, `hsl(${props.hue - 6} 55% 30%)`]
})
const glowColor = computed(() => props.kind === 'ocean' ? `hsl(${props.hue} 70% 75%)` : `hsl(${props.hue + 6} 80% 72%)`)
</script>

<template>
  <svg
    viewBox="-200 -200 400 400"
    overflow="visible"
    aria-hidden="true"
  >
    <defs>
      <clipPath :id="`${id}-clip`">
        <circle r="100" />
      </clipPath>
      <radialGradient
        :id="`${id}-base`"
        cx="0.35"
        cy="0.3"
        r="0.8"
      >
        <stop
          offset="0"
          :stop-color="base[0]"
        />
        <stop
          offset="1"
          :stop-color="base[1]"
        />
      </radialGradient>
      <radialGradient
        :id="`${id}-shade`"
        cx="0.3"
        cy="0.26"
        r="0.95"
      >
        <stop
          offset="0"
          stop-color="#000"
          stop-opacity="0"
        />
        <stop
          offset="0.42"
          stop-color="#000"
          stop-opacity="0.18"
        />
        <stop
          offset="0.7"
          stop-color="#000"
          stop-opacity="0.78"
        />
        <stop
          offset="1"
          stop-color="#000"
          stop-opacity="0.92"
        />
      </radialGradient>
      <linearGradient
        :id="`${id}-night`"
        x1="0.15"
        y1="0.05"
        x2="0.95"
        y2="0.95"
      >
        <stop
          offset="0.5"
          stop-color="#05070a"
          stop-opacity="0"
        />
        <stop
          offset="0.8"
          stop-color="#05070a"
          stop-opacity="0.75"
        />
        <stop
          offset="1"
          stop-color="#05070a"
          stop-opacity="0.95"
        />
      </linearGradient>
      <radialGradient
        :id="`${id}-warmth`"
        cx="0.3"
        cy="0.3"
        r="0.7"
      >
        <stop
          offset="0"
          :stop-color="glowColor"
          stop-opacity="0.9"
        />
        <stop
          offset="1"
          :stop-color="glowColor"
          stop-opacity="0"
        />
      </radialGradient>
      <radialGradient :id="`${id}-glow`">
        <stop
          offset="0.6"
          :stop-color="glowColor"
          :stop-opacity="glow"
        />
        <stop
          offset="1"
          :stop-color="glowColor"
          stop-opacity="0"
        />
      </radialGradient>
      <linearGradient
        :id="`${id}-ring`"
        x1="0"
        x2="1"
      >
        <stop
          offset="0"
          :stop-color="`hsl(${hue} 50% 70%)`"
          stop-opacity="0.15"
        />
        <stop
          offset="0.5"
          :stop-color="`hsl(${hue} 70% 82%)`"
          stop-opacity="0.75"
        />
        <stop
          offset="1"
          :stop-color="`hsl(${hue} 50% 70%)`"
          stop-opacity="0.2"
        />
      </linearGradient>
      <filter
        :id="`${id}-swirl`"
        x="-20%"
        y="-20%"
        width="140%"
        height="140%"
      >
        <feTurbulence
          type="fractalNoise"
          :baseFrequency="kind === 'ocean' ? '0.018 0.04' : '0.006 0.045'"
          numOctaves="4"
          :seed="seed"
        />
        <feDisplacementMap
          in="SourceGraphic"
          :scale="kind === 'ocean' ? 34 : 26"
        />
        <feGaussianBlur stdDeviation="1.6" />
      </filter>
      <filter
        :id="`${id}-grain`"
        x="0"
        y="0"
        width="100%"
        height="100%"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.09"
          numOctaves="2"
          :seed="seed + 2"
        />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1" />
      </filter>
    </defs>

    <circle
      r="135"
      :fill="`url(#${id}-glow)`"
    />

    <g
      v-if="ring"
      :transform="`rotate(${tilt})`"
    >
      <path
        v-for="(rx, i) in [150, 166, 184]"
        :key="`b${i}`"
        :d="`M${-rx} 0 A${rx} ${rx * 0.17} 0 0 1 ${rx} 0`"
        fill="none"
        :stroke="`url(#${id}-ring)`"
        :stroke-width="i === 1 ? 7 : 3"
        :opacity="0.55"
      />
    </g>

    <g :clip-path="`url(#${id}-clip)`">
      <circle
        r="100"
        :fill="`url(#${id}-base)`"
      />
      <g
        v-if="kind !== 'rocky'"
        :filter="`url(#${id}-swirl)`"
        :transform="`rotate(${kind === 'gas' ? tilt * 0.4 : -8})`"
      >
        <rect
          v-for="b in bands"
          :key="b.y"
          x="-130"
          :y="b.y"
          width="260"
          :height="b.h + 0.5"
          :fill="b.fill"
          :opacity="b.o"
        />
      </g>
      <g v-else>
        <g
          v-for="c in craters"
          :key="c.id"
        >
          <circle
            :cx="c.x + c.r * 0.12"
            :cy="c.y + c.r * 0.12"
            :r="c.r"
            fill="#fff"
            opacity="0.14"
          />
          <circle
            :cx="c.x"
            :cy="c.y"
            :r="c.r * 0.92"
            fill="#000"
            opacity="0.28"
          />
        </g>
      </g>
      <rect
        x="-100"
        y="-100"
        width="200"
        height="200"
        :filter="`url(#${id}-grain)`"
        opacity="0.1"
      />
      <circle
        r="100"
        :fill="`url(#${id}-warmth)`"
        style="mix-blend-mode: soft-light"
      />
      <circle
        r="100"
        :fill="`url(#${id}-shade)`"
      />
      <circle
        r="100"
        :fill="`url(#${id}-night)`"
      />
    </g>

    <g
      v-if="ring"
      :transform="`rotate(${tilt})`"
    >
      <path
        v-for="(rx, i) in [150, 166, 184]"
        :key="`f${i}`"
        :d="`M${-rx} 0 A${rx} ${rx * 0.17} 0 0 0 ${rx} 0`"
        fill="none"
        :stroke="`url(#${id}-ring)`"
        :stroke-width="i === 1 ? 7 : 3"
      />
    </g>
  </svg>
</template>
