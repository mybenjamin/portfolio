<script setup lang="ts">
import { caseStudies } from '~/data/site'

const route = useRoute()
const index = computed(() => caseStudies.findIndex(c => c.slug === route.params.slug))
const study = computed(() => caseStudies[index.value])

if (!study.value) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}

const next = computed(() => caseStudies[(index.value + 1) % caseStudies.length]!)
const pad = (n: number) => String(n).padStart(2, '0')
const startYear = (period: string) => Number.parseInt(period.replace(/^\D+/, ''), 10)

useSeoMeta({
  title: () => study.value?.title,
  description: () => study.value?.summary,
  ogTitle: () => study.value?.title,
  ogDescription: () => study.value?.summary
})

/* The whole page takes the job's road colours (tokens.css, assembly.css); brand-<slug> stays for brands.css */
const jobPaper: Record<string, string> = { superbalist: '#1d6b45', luno: '#0b1f4d', kurtosys: '#b3261e', ioco: '#f2c230' }
useHead({
  htmlAttrs: { class: () => `brand brand-${study.value?.brand} as-case as-case--${study.value?.brand} as-job--${study.value?.brand}` },
  meta: [{ name: 'theme-color', content: () => jobPaper[study.value?.brand ?? ''] }]
})

/* Scrollspy for the parts index, and how far through the parts the reader is */
const active = ref(0)
const parts = ref<HTMLElement[]>([])
const body = ref<HTMLElement>()
const read = ref(0)
let io: IntersectionObserver | undefined
let frame = 0
function measure() {
  frame = 0
  const el = body.value
  if (!el) return
  const r = el.getBoundingClientRect()
  read.value = Math.min(Math.max((window.innerHeight / 2 - r.top) / r.height, 0), 1)
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(measure)
}
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) active.value = parts.value.indexOf(e.target as HTMLElement)
    }
  }, { rootMargin: '-35% 0px -55% 0px' })
  parts.value.forEach(el => io!.observe(el))
  window.addEventListener('scroll', onScroll, { passive: true })
  measure()
})
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <article v-if="study">
    <!-- Head: the title beside the job's object, the start year far behind -->
    <header
      v-depth
      class="bp-section bp-case-head"
    >
      <span
        class="as-case-year as-drift"
        style="--d: -140"
        aria-hidden="true"
      >{{ startYear(study.period) }}</span>
      <div class="bp-shell bp-case-grid">
        <div class="as-case-copy">
          <p class="bp-label">
            {{ study.company }}, case study {{ pad(index + 1) }} of {{ pad(caseStudies.length) }}
          </p>
          <h1 class="bp-case-title">
            {{ study.title }}
          </h1>
          <p class="bp-lead bp-case-lede">
            {{ study.lede }}
          </p>
        </div>
        <div
          class="as-case-object as-drift"
          style="--d: -60"
        >
          <JobObject
            :kind="study.brand"
            :year="startYear(study.period)"
          />
        </div>
      </div>
      <div class="bp-shell">
        <dl class="bp-block bp-case-facts">
          <div
            v-for="f in study.facts"
            :key="f.label"
          >
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </header>

    <!-- Stats: an inverted slab cut on the slant, each figure on a rising block -->
    <section
      v-depth
      class="bp-section bp-brand-band as-shape as-shape--slant"
      aria-labelledby="snapshot"
    >
      <div class="bp-shell">
        <h2
          id="snapshot"
          class="bp-case-h2"
        >
          My part in {{ study.company }}
        </h2>
        <ul class="bp-stats">
          <li
            v-for="(s, i) in study.stats"
            :key="s.label"
            v-tilt="10"
            class="as-stat"
            :style="{ '--i': i }"
          >
            <div
              class="as-stat-block"
              aria-hidden="true"
            >
              <div class="as-stat-rig">
                <div class="as-slab as-stat-slab">
                  <div class="as-face as-top" />
                  <div class="as-face as-front" />
                  <div class="as-face as-side" />
                </div>
              </div>
            </div>
            <b class="bp-stat-value">{{ s.value }}</b>
            <span class="bp-stat-label">{{ s.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Parts: a road down the left that fills as you read -->
    <div
      class="bp-section as-case-body-wrap"
      :style="{ '--read': read }"
    >
      <div class="bp-shell bp-case-body">
        <nav
          aria-label="Parts"
          class="bp-parts-nav"
        >
          <p class="bp-label">
            Parts
          </p>
          <ol>
            <li
              v-for="(p, i) in study.parts"
              :key="p.title"
            >
              <a
                :href="`#p${i + 1}`"
                class="bp-parts-link"
                :aria-current="active === i ? 'true' : undefined"
              >
                <span class="bp-num">{{ pad(i + 1) }}</span>
                {{ p.title }}
              </a>
            </li>
          </ol>
        </nav>

        <div
          ref="body"
          class="bp-case-parts"
        >
          <span
            class="as-case-road"
            aria-hidden="true"
          ><span class="as-case-road-fill" /></span>
          <section
            v-for="(p, i) in study.parts"
            :id="`p${i + 1}`"
            ref="parts"
            :key="p.title"
            v-depth
            class="bp-part"
          >
            <span
              class="bp-num as-part-num as-drift"
              style="--d: -50"
            >{{ pad(i + 1) }}</span>
            <h2 class="bp-case-h2">
              {{ p.title }}
            </h2>
            <p
              v-for="b in p.body"
              :key="b"
            >
              {{ b }}
            </p>
            <ul
              v-if="p.bullets"
              class="bp-ticks"
            >
              <li
                v-for="b in p.bullets"
                :key="b"
              >
                {{ b }}
              </li>
            </ul>
          </section>

          <section class="bp-part">
            <h2 class="bp-case-h2">
              Built with
            </h2>
            <p>{{ study.stack.join(', ') }}</p>
          </section>
        </div>
      </div>
    </div>

    <!-- Next: a card in the next job's colours, its object beside it -->
    <div class="bp-shell bp-next-wrap">
      <div
        v-depth
        :class="`bp-row-link bp-next as-job--${next.brand}`"
      >
        <div class="as-next-copy">
          <p class="as-next-label">
            Next case study, {{ next.company }}
          </p>
          <NuxtLink
            :to="`/work/${next.slug}`"
            class="bp-next-title"
          >
            {{ next.title }}
          </NuxtLink>
        </div>
        <div class="as-next-object">
          <JobObject
            :kind="next.brand"
            :year="startYear(next.period)"
          />
        </div>
      </div>
    </div>

    <ContactSection />
  </article>
</template>

<style>
/* head */
.bp-case-head { position: relative; overflow: clip; padding-top: var(--space-2xl); }
.as-case-year { position: absolute; right: 2%; top: 4%; font: 700 clamp(9rem, 26vw, 24rem)/0.8 var(--font-display); letter-spacing: -0.05em; color: var(--color-ink); opacity: 0.09; pointer-events: none; }
.bp-case-grid { position: relative; display: grid; gap: var(--space-xl) var(--gap-columns); align-items: center; }
@media (min-width: 64rem) { .bp-case-grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); min-height: calc(78svh - var(--ui-header-height)); } }
.bp-case-title { margin-top: var(--space-md); font-size: clamp(2.25rem, 3.4vw + 1rem, 4.25rem); max-width: 16ch; }
.bp-case-lede { margin-top: var(--space-lg); max-width: 52ch; }
.as-case-object { position: relative; }
@media (max-width: 64rem) { .as-case-object { margin-top: var(--space-2xl); } }
.bp-case-facts { position: relative; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: var(--space-xl); background: var(--color-paper-2); box-shadow: 8px 8px 0 var(--color-ink); }
@media (min-width: 64rem) { .bp-case-facts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.bp-case-h2 { font-size: var(--text-2xl); max-width: 26ch; }

/* the stats: the job's colours turned inside out, on a slanted slab */
.bp-brand-band.as-shape { --shape-bg: var(--color-brand); background: none; padding-block: calc(var(--section-gap-s) + 56px); }
.bp-stats { display: grid; gap: var(--space-xl) var(--gap-columns); margin: var(--space-xl) 0 0; padding: 0; list-style: none; }
@media (min-width: 48rem) { .bp-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.bp-stats li { display: grid; gap: var(--space-sm); align-content: start; padding-top: var(--space-md); border-top: var(--rule-heavy) solid var(--color-rule); }
.as-stat-block { position: relative; height: 180px; }
.as-stat-rig { position: absolute; left: 30%; top: 56px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }
.as-stat-slab { --w: 64px; --t: calc(30px + var(--i) * 26px); left: -32px; top: -32px; width: var(--w); height: var(--w);
  --color-face-top: var(--color-brand-ink); --color-face-left: color-mix(in oklab, var(--color-brand-ink) 70%, var(--color-brand)); --color-face-right: color-mix(in oklab, var(--color-brand-ink) 45%, var(--color-brand)); --color-face-edge: var(--color-brand); }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-stat-rig { transform: rotateX(calc(58deg + var(--rx, 0deg))) rotateZ(calc(-45deg + var(--ry, 0deg) * 3)); transition: transform var(--dur-long) var(--ease-out); }
  html:not(.motion-paused) .as-stat-slab { transform: translateZ(calc(max(var(--p, 0) * -1, 0) * (var(--i) + 1) * 40px)); }
}
.bp-stat-value { font: 700 clamp(1.75rem, 3vw, 2.75rem)/1.05 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); overflow-wrap: break-word; min-width: 0; }
.bp-stat-label { color: var(--color-ink-2); }

/* parts: a road down the left of the text that fills as you read */
.bp-case-body { display: grid; gap: var(--space-xl) var(--gap-columns); }
@media (min-width: 64rem) { .bp-case-body { grid-template-columns: 240px minmax(0, 720px); } }
.bp-parts-nav { display: none; }
@media (min-width: 64rem) {
  .bp-parts-nav { display: block; position: sticky; top: calc(var(--ui-header-height) + var(--space-xl)); align-self: start; }
}
.bp-parts-nav ol { margin: var(--space-sm) 0 0; padding: 0; list-style: none; border-left: var(--rule-hair) solid var(--color-rule-2); }
.bp-parts-link { display: flex; gap: var(--space-sm); padding: var(--space-xs) var(--space-md); margin-left: -1px; border-left: 3px solid transparent;
  color: var(--color-muted); font-size: var(--text-sm); text-decoration: none; transition: color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out); }
.bp-parts-link:hover { color: var(--color-ink); }
.bp-parts-link[aria-current="true"] { color: var(--color-ink); border-left-color: var(--color-ink); }
.bp-parts-link:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.bp-parts-link .bp-num { color: inherit; }
.bp-case-parts { position: relative; display: grid; gap: var(--space-3xl); padding-left: var(--space-2xl); }
.as-case-road { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--color-rule-2); }
.as-case-road-fill { position: absolute; inset: 0; background: var(--color-ink); transform-origin: top; transform: scaleY(var(--read, 0)); }
.bp-part { position: relative; display: grid; gap: var(--space-md); }
.bp-part::before { content: ""; position: absolute; left: calc(var(--space-2xl) * -1 - 7px); top: 0.6em; width: 18px; height: 18px; background: var(--color-ink); box-shadow: 0 0 0 5px var(--color-paper); transform: rotate(45deg); }
.as-part-num { font: 700 clamp(3rem, 6vw, 5rem)/0.9 var(--font-display); color: var(--color-brand-line); }
.bp-part p { font-size: var(--text-lead); line-height: 1.6; max-width: 62ch; }
.bp-part .bp-ticks li { font-size: var(--text-lead); line-height: 1.55; }
.bp-part .bp-ticks li::before { background: var(--color-ink); }

/* next: a card in the next job's colours */
.bp-next-wrap { padding-bottom: var(--section-gap-s); }
.bp-next { display: grid; gap: var(--space-lg) var(--gap-columns); align-items: center; padding: var(--space-xl) var(--space-2xl); background: var(--job-bg); color: var(--job-ink);
  border: var(--rule-heavy) solid var(--color-ink); box-shadow: 10px 10px 0 var(--color-ink); transition: translate var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out); }
@media (min-width: 52rem) { .bp-next { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.bp-next:hover { translate: -3px -3px; box-shadow: 13px 13px 0 var(--color-ink); }
.as-next-label { font-size: var(--text-sm); font-weight: 500; color: var(--job-muted); }
.bp-next-title { display: block; margin-top: var(--space-sm); font: 700 clamp(1.5rem, 2.6vw, 2.5rem)/1.1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--job-ink); text-decoration: none; max-width: 22ch; }
.bp-next-title::after { content: ""; position: absolute; inset: 0; }
.bp-next-title:focus-visible { outline: none; }
.bp-next:has(.bp-next-title:focus-visible) { outline: 3px solid var(--color-ink); outline-offset: 4px; }
.as-next-object .as-obj { height: clamp(200px, 24vw, 280px); }
@media (max-width: 52rem) { .as-next-object { display: none; } }
</style>
