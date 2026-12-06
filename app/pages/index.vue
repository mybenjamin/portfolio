<script setup lang="ts">
import { caseStudies, certifications, chapters, profile, skills, whatIDo } from '~/data/site'

useSeoMeta({ ogTitle: `${profile.name} · ${profile.role}` })

const pad = (n: number) => String(n).padStart(2, '0')

/* the career as one measured run, first year to now */
const timeline = [...chapters].reverse()
const startYear = (period: string) => Number.parseInt(period, 10)
const first = startYear(timeline[0]!.period)
const now = new Date().getFullYear()
const span = Math.max(now - first, 1)

/* the hero stack: the layers I build, bottom up, named from the toolkit */
const group = (name: string) => skills.find(g => g.group === name)?.items ?? []
const pick = (name: string, items: string[]) => group(name).filter(i => items.includes(i))
const layers = [
  { title: 'Data', detail: [...pick('Backend', ['Microsoft SQL Server']), ...pick('Languages', ['T-SQL'])].join(', ') },
  { title: 'Services', detail: pick('Backend', ['Node.js', 'NestJS', 'ASP.NET MVC']).join(', ') },
  { title: 'Interface', detail: pick('Frontend', ['Vue.js', 'Nuxt', 'Angular', 'React']).join(', ') },
  { title: 'Delivery', detail: pick('Tools & platforms', ['Docker', 'Azure', 'Google Cloud']).join(', ') }
]

/* the experience stack: one floor per job, the first at the bottom */
const floors = timeline.map(c => ({ title: c.company, detail: c.period, brand: c.brand }))
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      id="hero"
      class="as-hero"
      aria-labelledby="hero-title"
    >
      <div class="bp-shell as-hero-grid">
        <div class="as-hero-copy">
          <h1 id="hero-title">
            Fast, accessible front-ends
          </h1>
          <p class="bp-lead as-hero-lead">
            Software engineer in Cape Town. {{ profile.availability }}.
          </p>
          <div class="bp-actions as-hero-actions">
            <a
              :href="`mailto:${profile.email}`"
              class="bp-btn bp-btn--primary"
            >Email me</a>
            <NuxtLink
              to="#work"
              class="bp-btn"
            >
              See the work
            </NuxtLink>
          </div>
        </div>
        <IsoStack
          class="as-hero-stack"
          mode="open"
          :layers="layers"
          :label="`An isometric stack of the four layers I build, bottom up: ${layers.map(l => `${l.title}, ${l.detail}`).join('; ')}.`"
        />
      </div>
    </section>

    <!-- The span, as a dimension -->
    <section
      class="bp-section bp-band as-span"
      aria-labelledby="span-title"
    >
      <div class="bp-shell as-span-grid">
        <h2
          id="span-title"
          class="as-span-figure"
        >
          {{ span }} years
        </h2>
        <div>
          <div
            class="as-dim"
            aria-hidden="true"
          >
            <span class="bp-num">{{ first }}</span>
            <span class="as-dim-line" />
            <span class="bp-num">{{ now }}</span>
          </div>
          <p class="bp-lead as-span-lead">
            {{ profile.intro }}
          </p>
        </div>
      </div>
    </section>

    <!-- Work: three modules -->
    <section
      id="work"
      class="bp-section"
      aria-labelledby="work-title"
    >
      <div class="bp-shell">
        <div class="bp-head">
          <h2 id="work-title">
            Selected work
          </h2>
          <p>Three case studies, newest first: what each team needed, and the part I built.</p>
        </div>
        <ol
          v-depth
          class="as-modules"
        >
          <li
            v-for="(c, i) in caseStudies"
            :key="c.slug"
            v-tilt="12"
            class="bp-row-link as-module as-drift"
            :style="{ '--d': -20 - i * 24 }"
          >
            <div
              class="as-cube"
              aria-hidden="true"
            >
              <div class="as-cube-rig">
                <div :class="`as-slab as-cube-slab as-branded brand-${c.brand}`">
                  <div class="as-face as-top" />
                  <div class="as-face as-front" />
                  <div class="as-face as-side" />
                </div>
              </div>
            </div>
            <p class="bp-label as-module-meta">
              <span class="bp-num">{{ pad(i + 1) }}</span>
              <span>{{ c.period }}</span>
            </p>
            <h3 class="as-module-company">
              <NuxtLink :to="`/work/${c.slug}`">
                {{ c.company }}
              </NuxtLink>
            </h3>
            <p class="as-module-title">
              {{ c.title }}
            </p>
            <p class="bp-label">
              {{ c.category }}
            </p>
          </li>
        </ol>
      </div>
    </section>

    <!-- What I do -->
    <section
      id="about"
      class="bp-section bp-band"
      aria-labelledby="what-title"
    >
      <div class="bp-shell">
        <div class="bp-head">
          <h2 id="what-title">
            What I do
          </h2>
          <div class="as-what-copy">
            <p
              v-for="p in whatIDo.paragraphs"
              :key="p"
            >
              {{ p }}
            </p>
          </div>
        </div>
        <ul class="as-pillars">
          <li
            v-for="p in whatIDo.pillars"
            :key="p.title"
          >
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Experience: the floors drop into place -->
    <section
      id="experience"
      class="bp-section as-petrol"
      aria-labelledby="exp-title"
    >
      <div class="bp-shell">
        <div class="bp-head">
          <h2 id="exp-title">
            How I got here
          </h2>
          <p>
            I started in consulting, building Vue front-ends and admin tools for clients, then moved into product teams where I could own what I ship.
            <NuxtLink
              to="/about"
              class="bp-link"
            >The longer version</NuxtLink>
          </p>
        </div>

        <div class="as-exp-grid">
          <IsoStack
            mode="assemble"
            :layers="floors"
            :label="`Four floors stacked bottom up, one per job: ${floors.map(f => `${f.title}, ${f.detail}`).join('; ')}.`"
          />
          <ol class="as-stages">
            <li
              v-for="c in [...timeline].reverse()"
              :key="c.company"
              :class="`brand-${c.brand}`"
            >
              <span class="bp-num as-stage-years">{{ c.period }}</span>
              <h3>{{ c.company }}</h3>
              <p class="as-stage-title">
                {{ c.title }}
              </p>
              <p class="bp-label">
                Picked up: {{ c.pickedUp }}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- Toolkit -->
    <section
      id="toolkit"
      class="bp-section"
      aria-labelledby="tools-title"
    >
      <div class="bp-shell">
        <div class="bp-head">
          <h2 id="tools-title">
            Toolkit
          </h2>
          <p>What I reach for day to day, and what I’ve shipped with before.</p>
        </div>
        <table class="bp-register as-tools">
          <thead>
            <tr>
              <th scope="col">
                Group
              </th>
              <th scope="col">
                Tools
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="g in skills"
              :key="g.group"
            >
              <th
                scope="row"
                class="as-tools-group"
              >
                {{ g.group }}
              </th>
              <td>{{ g.items.join(', ') }}</td>
            </tr>
            <tr>
              <th
                scope="row"
                class="as-tools-group"
              >
                Certification
              </th>
              <td>{{ certifications.join(', ') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <ContactSection />
  </div>
</template>

<style>
/* hero */
.as-hero { padding: var(--space-2xl) 0 var(--section-gap-s); }
.as-hero-grid { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: center; }
@media (min-width: 60rem) {
  .as-hero-grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
  .as-hero { min-height: calc(100svh - var(--ui-header-height)); display: grid; align-items: center; padding-block: var(--space-xl); }
}
.as-hero h1 { font-size: var(--text-display); max-width: 12ch; }
.as-hero-lead { margin-top: var(--space-lg); }
.as-hero-actions { margin-top: var(--space-xl); }

/* the span, set as a dimension */
.as-span-grid { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: end; }
@media (min-width: 60rem) { .as-span-grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } }
.as-span-figure { font-size: clamp(4rem, 9vw, 8rem); line-height: 0.9; max-width: none; font-variant-numeric: tabular-nums; }
.as-dim { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-sm); }
.as-dim-line { position: relative; height: var(--rule-hair); background: var(--color-ink); }
.as-dim-line::before, .as-dim-line::after { content: ""; position: absolute; top: calc(var(--tick) / -2); width: var(--rule-hair); height: var(--tick); background: var(--color-ink); transform: rotate(45deg); }
.as-dim-line::before { left: 0; }
.as-dim-line::after { right: 0; }
.as-span-lead { margin-top: var(--space-lg); max-width: 52ch; }

/* work: modules, each with its own block in the company's colour */
.as-modules { display: grid; gap: var(--gap-columns); margin: 0; padding: 0; list-style: none; }
@media (min-width: 52rem) { .as-modules { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.as-module { display: grid; gap: var(--space-xs); align-content: start; padding: var(--space-lg); background: var(--color-paper); border: var(--rule-hair) solid var(--color-rule); box-shadow: 6px 6px 0 var(--color-face-edge);
  color: var(--color-ink-2); transition: box-shadow var(--dur-short) var(--ease-out), translate var(--dur-short) var(--ease-out); }
.as-module:hover, .as-module:focus-within { translate: -3px -3px; box-shadow: 9px 9px 0 var(--color-face-edge); }
.as-cube { position: relative; height: 190px; margin-bottom: var(--space-sm); }
.as-cube-rig { position: absolute; left: 50%; top: 60px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }
.as-cube-slab { --w: 84px; --t: 84px; left: -42px; top: -42px; width: var(--w); height: var(--w); }
.as-module-meta { display: flex; justify-content: space-between; }
.as-module-company { font-size: var(--text-2xl); }
.as-module-company a { color: inherit; text-decoration: none; }
.as-module-title { color: var(--color-ink); }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-cube-rig { transform: rotateX(calc(58deg + var(--rx, 0deg))) rotateZ(calc(-45deg + var(--ry, 0deg) * 3)); transition: transform var(--dur-long) var(--ease-out); }
  html:not(.motion-paused) .as-cube-slab { transform: translateZ(calc(max(var(--p, 0) * -1, 0) * 80px)); }
}

/* what I do */
.as-what-copy { display: grid; gap: var(--space-md); }
.as-pillars { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; border: var(--rule-hair) solid var(--color-rule); background: var(--color-paper); }
@media (min-width: 48rem) { .as-pillars { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.as-pillars li { display: grid; gap: var(--space-xs); align-content: start; padding: var(--space-lg); }
.as-pillars li + li { border-top: var(--rule-hair) solid var(--color-rule); }
@media (min-width: 48rem) { .as-pillars li + li { border-top: 0; border-left: var(--rule-hair) solid var(--color-rule); } }
.as-pillars h3 { font-size: var(--text-lg); }

/* experience */
.as-exp-grid { display: grid; gap: var(--space-2xl) var(--gap-columns); align-items: center; }
@media (min-width: 64rem) { .as-exp-grid { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); } }
.as-stages { display: grid; gap: var(--space-lg); margin: 0; padding: 0; list-style: none; }
@media (min-width: 40rem) { .as-stages { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.as-stages li { display: grid; gap: var(--space-2xs); align-content: start; padding-top: var(--space-sm); border-top: 3px solid var(--color-brand-line); }
.as-stages h3 { font-size: var(--text-lg); color: var(--color-petrol-ink); }
.as-stage-years { font-size: var(--text-sm); color: var(--color-petrol-muted); }
.as-stage-title { color: var(--color-petrol-ink); }
.as-stages .bp-label { color: var(--color-petrol-muted); }

/* toolkit */
.as-tools th.as-tools-group { width: 28%; font: 600 var(--text-md)/1.3 var(--font-display); color: var(--color-ink); border-bottom: 0; border-top: var(--rule-hair) solid var(--color-rule-2); vertical-align: top; padding: var(--space-md); }
</style>
