<script setup lang="ts">
/**
 * "How I got here" as a long vertical road, first job at the top. Each job
 * is a screen-tall stop in its own colours; as the next stop comes up to the
 * middle of the screen its colours fade in over the whole section, so the
 * page turns from one job to the next with the scroll. Inside a stop three
 * layers drift at their own rates: the year far back, the object, the words.
 *
 * Without scripting each stop simply carries its own ground. The colour
 * change is not motion, so it also runs when motion is paused; the drift
 * and the objects' movement stop.
 */
import { caseStudies, chapters } from '~/data/site'

const stops = [...chapters].reverse().map(c => ({
  ...c,
  year: Number.parseInt(c.period, 10),
  study: caseStudies.find(s => s.brand === c.brand)
}))

const road = ref<HTMLElement>()
const panels = ref<HTMLElement[]>([])
const live = ref(false)
const weights = ref<number[]>(stops.map((_, i) => (i === 0 ? 1 : 0)))
const progress = ref(0)
/* the job whose colours lead: the road line and pins take its ink */
const lead = computed(() => stops[weights.value.reduce((at, w, i) => (w >= 0.5 ? i : at), 0)]!.brand)
let frame = 0

function update() {
  frame = 0
  const el = road.value
  if (!el || !panels.value.length) return
  const vh = window.innerHeight
  const mid = vh / 2
  const tops = panels.value.map(p => p.getBoundingClientRect().top)
  let active = 0
  tops.forEach((t, i) => {
    if (t <= mid) active = i
  })
  const next = tops[active + 1]
  const fade = next === undefined ? 0 : Math.min(Math.max(1 - (next - mid) / (vh * 0.45), 0), 1)
  weights.value = stops.map((_, i) => (i <= active ? 1 : i === active + 1 ? fade : 0))
  const r = el.getBoundingClientRect()
  progress.value = Math.min(Math.max((mid - r.top) / r.height, 0), 1)
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  live.value = true
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div
    ref="road"
    :class="['as-road', `as-job--${lead}`, { 'as-road--live': live }]"
    :style="{ '--road': progress }"
  >
    <div
      class="as-road-backdrop"
      aria-hidden="true"
    >
      <span
        v-for="(s, i) in stops"
        :key="s.company"
        :class="`as-road-sheet as-job--${s.brand}`"
        :style="{ opacity: weights[i] }"
      />
    </div>

    <div
      class="as-road-line"
      aria-hidden="true"
    >
      <span class="as-road-fill" />
    </div>

    <ol class="as-road-stops">
      <li
        v-for="(s, i) in stops"
        :key="s.company"
        ref="panels"
        v-depth
        :class="`as-stop as-job--${s.brand}`"
        :data-side="i % 2 ? 'right' : 'left'"
      >
        <span
          class="as-stop-year as-drift"
          style="--d: -160"
          aria-hidden="true"
        >{{ s.year }}</span>
        <span
          class="as-stop-pin"
          aria-hidden="true"
        />
        <div
          class="as-stop-object as-drift"
          style="--d: -70"
        >
          <JobObject
            :kind="s.brand"
            :year="s.year"
          />
        </div>
        <div class="as-stop-card">
          <p class="as-stop-period">
            {{ s.period }}
          </p>
          <h3 class="as-stop-company">
            {{ s.company }}
          </h3>
          <p class="as-stop-title">
            {{ s.title }}
          </p>
          <p
            v-for="b in s.body"
            :key="b"
            class="as-stop-body"
          >
            {{ b }}
          </p>
          <p class="as-stop-picked">
            <span>Picked up</span> {{ s.pickedUp }}
          </p>
          <NuxtLink
            v-if="s.study"
            :to="`/work/${s.study.slug}`"
            class="as-stop-link"
          >
            Read the {{ s.study.company }} case study
          </NuxtLink>
        </div>
      </li>
    </ol>
  </div>
</template>

<style>
/* each job's sheet, as a set of variables the stop and the backdrop both read */
.as-job--ioco { --job-bg: var(--job-ioco-bg); --job-ink: var(--job-ioco-ink); --job-muted: var(--job-ioco-muted); --job-line: var(--job-ioco-line); }
.as-job--kurtosys { --job-bg: var(--job-kurtosys-bg); --job-ink: var(--job-kurtosys-ink); --job-muted: var(--job-kurtosys-muted); --job-line: var(--job-kurtosys-line); }
.as-job--luno { --job-bg: var(--job-luno-bg); --job-ink: var(--job-luno-ink); --job-muted: var(--job-luno-muted); --job-line: var(--job-luno-line); }
.as-job--superbalist { --job-bg: var(--job-superbalist-bg); --job-ink: var(--job-superbalist-ink); --job-muted: var(--job-superbalist-muted); --job-line: var(--job-superbalist-line); }

.as-road { position: relative; isolation: isolate; color: var(--job-ink); }
.as-road-backdrop { position: sticky; top: 0; height: 100vh; margin-bottom: -100vh; z-index: -1; display: none; }
.as-road--live .as-road-backdrop { display: block; }
.as-road-sheet { position: absolute; inset: 0; background: var(--job-bg); }

/* the road: a line down the page that fills as you travel it */
.as-road-line { position: absolute; top: 0; bottom: 0; left: 50%; width: 4px; margin-left: -2px; background: color-mix(in oklab, currentcolor 18%, transparent); z-index: 0; }
.as-road-fill { position: absolute; inset: 0; background: currentcolor; transform-origin: top; transform: scaleY(var(--road, 0)); }

.as-road-stops { margin: 0; padding: 0; list-style: none; }
.as-stop { position: relative; display: grid; align-items: center; gap: var(--space-xl) calc(var(--gap-columns) * 3); min-height: 100vh;
  padding: var(--space-3xl) max(var(--gutter), calc((100% - var(--container)) / 2 + var(--gutter))); background: var(--job-bg); color: var(--job-ink); overflow: clip; }
.as-road--live .as-stop { background: transparent; }
@media (min-width: 56rem) {
  .as-stop { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .as-stop[data-side="right"] .as-stop-object { order: 2; }
}
/* the far layer: the year the job started, huge and faint */
.as-stop-year { position: absolute; z-index: 0; top: 8%; font: 700 clamp(8rem, 22vw, 20rem)/0.8 var(--font-display); letter-spacing: -0.05em; color: var(--job-ink); opacity: 0.1; pointer-events: none; }
.as-stop[data-side="left"] .as-stop-year { right: 4%; }
.as-stop[data-side="right"] .as-stop-year { left: 4%; }
.as-stop-pin { position: absolute; left: 50%; top: 50%; width: 22px; height: 22px; margin: -11px 0 0 -11px; background: var(--job-ink); box-shadow: 0 0 0 6px var(--job-bg); transform: rotate(45deg); z-index: 1; }
.as-stop-object, .as-stop-card { position: relative; z-index: 1; }
.as-stop-card { display: grid; gap: var(--space-sm); align-content: center; max-width: 34rem; }
.as-stop-period { font-weight: 500; color: var(--job-muted); font-variant-numeric: tabular-nums; }
.as-stop-company { font-size: clamp(2.25rem, 4vw, 3.75rem); line-height: 1; color: var(--job-ink); }
.as-stop-title { font: 600 var(--text-xl)/1.25 var(--font-display); color: var(--job-ink); }
.as-stop-body { color: var(--job-ink); max-width: 52ch; }
.as-stop-picked { margin-top: var(--space-xs); padding-top: var(--space-sm); border-top: var(--rule-hair) solid color-mix(in oklab, var(--job-ink) 35%, transparent); color: var(--job-ink); }
.as-stop-picked span { display: block; font-size: var(--text-sm); color: var(--job-muted); }
.as-stop-link { justify-self: start; margin-top: var(--space-sm); color: var(--job-ink); font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.25em; }
.as-stop-link:hover { text-decoration-color: transparent; }
.as-stop-link:focus-visible { outline: 2px solid var(--job-ink); outline-offset: 4px; }
@media (max-width: 56rem) {
  .as-road-line, .as-stop-pin { left: var(--space-lg); }
  .as-stop { padding-left: calc(var(--space-lg) + var(--space-xl)); min-height: auto; padding-block: var(--space-3xl); }
  .as-stop-year { top: 2%; }
}
</style>
