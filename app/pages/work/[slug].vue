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

useSeoMeta({
  title: () => study.value?.title,
  description: () => study.value?.summary,
  ogTitle: () => study.value?.title,
  ogDescription: () => study.value?.summary
})

/* The whole page takes the company's brand colours (brands.css) */
const brandPaper: Record<string, string> = { superbalist: '#161616', luno: '#202632', kurtosys: '#071935', ioco: '#0b3040' }
useHead({
  htmlAttrs: { class: () => `brand brand-${study.value?.brand}` },
  meta: [{ name: 'theme-color', content: () => brandPaper[study.value?.brand ?? ''] }]
})

/* Scrollspy for the parts index */
const active = ref(0)
const parts = ref<HTMLElement[]>([])
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) active.value = parts.value.indexOf(e.target as HTMLElement)
    }
  }, { rootMargin: '-35% 0px -55% 0px' })
  parts.value.forEach(el => io!.observe(el))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <article v-if="study">
    <header class="bp-section bp-case-head">
      <div class="bp-shell bp-case-grid">
        <div>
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

    <section
      v-depth
      class="bp-section bp-brand-band"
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

    <div class="bp-section">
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

        <div class="bp-case-parts">
          <section
            v-for="(p, i) in study.parts"
            :id="`p${i + 1}`"
            ref="parts"
            :key="p.title"
            class="bp-part"
          >
            <span class="bp-num">{{ pad(i + 1) }}</span>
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

    <div class="bp-shell bp-next-wrap">
      <div class="bp-row-link bp-next">
        <p class="bp-label">
          <span
            :class="`brand-${next.brand} bp-swatch`"
            aria-hidden="true"
          />Next case study, {{ next.company }}
        </p>
        <NuxtLink
          :to="`/work/${next.slug}`"
          class="bp-next-title"
        >
          {{ next.title }}
        </NuxtLink>
      </div>
    </div>

    <ContactSection />
  </article>
</template>

<style>
.bp-case-head { padding-top: var(--space-3xl); }
.bp-case-grid { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: end; }
@media (min-width: 64rem) { .bp-case-grid { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
.bp-case-title { margin-top: var(--space-md); font-size: clamp(2.125rem, 2.8vw + 1rem, 3.5rem); max-width: 18ch; }
.bp-case-lede { margin-top: var(--space-lg); max-width: 52ch; }
.bp-case-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); background: var(--color-paper-2); box-shadow: 8px 8px 0 var(--color-brand-line); }
.bp-case-h2 { font-size: var(--text-2xl); max-width: 26ch; }

/* the brand band: each figure stands on a block that rises with the scroll, taller for the later ones */
.bp-brand-band { overflow: clip; }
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

.bp-case-body { display: grid; gap: var(--space-xl) var(--gap-columns); }
@media (min-width: 64rem) { .bp-case-body { grid-template-columns: 240px minmax(0, 680px); } }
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
.bp-case-parts { display: grid; gap: var(--space-3xl); }
.bp-part { display: grid; gap: var(--space-md); }
.bp-part > .bp-num { font: 700 var(--text-xl)/1 var(--font-display); }
.bp-part p { font-size: var(--text-lead); line-height: 1.6; max-width: 62ch; }
.bp-part .bp-ticks li { font-size: var(--text-lead); line-height: 1.55; }

.bp-next-wrap { padding-bottom: var(--section-gap-s); }
.bp-next { padding: var(--space-lg); background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); box-shadow: 8px 8px 0 var(--color-brand-line); transition: translate var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out); }
.bp-next:hover { translate: -3px -3px; box-shadow: 11px 11px 0 var(--color-brand-line); }
.bp-next-title { display: block; margin-top: var(--space-sm); font: 700 var(--text-2xl)/1.1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); text-decoration: none; max-width: 30ch; }
.bp-next-title::after { content: ""; position: absolute; inset: 0; }
.bp-next-title:focus-visible { outline: none; }
</style>
