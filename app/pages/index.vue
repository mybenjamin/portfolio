<script setup lang="ts">
import { aiWorkflow, caseStudies, certifications, chapters, profile, skills, whatIDo } from '~/data/site'

useSeoMeta({ ogTitle: `${profile.name} · ${profile.role}` })

const pad = (n: number) => String(n).padStart(2, '0')

/* the career as one measured run, first year to now */
const timeline = [...chapters].reverse()
const startYear = (period: string) => Number.parseInt(period, 10)
const first = startYear(timeline[0]!.period)
const now = new Date().getFullYear()
const span = Math.max(now - first, 1)
/* one block per year on the span's beam, in the colour of the job that year (the road's colours),
 * each later year at the same job a lighter step of it, so no two blocks match */
const jobIn = (y: number) => [...timeline].reverse().find(c => startYear(c.period) <= y)!.brand
const years = Array.from({ length: span }, (_, i) => first + i).map((y, i, all) => ({
  y,
  brand: jobIn(y),
  shade: all.slice(0, i).filter(p => jobIn(p) === jobIn(y)).length
}))

/* the hero stack: the layers I build, bottom up, named from the toolkit */
const group = (name: string) => skills.find(g => g.group === name)?.items ?? []
const pick = (name: string, items: string[]) => group(name).filter(i => items.includes(i))
const layers = [
  { title: 'Data', detail: [...pick('Backend', ['Microsoft SQL Server']), ...pick('Languages', ['T-SQL'])].join(', '), color: 'var(--job-luno-bg)' },
  { title: 'Services', detail: pick('Backend', ['Node.js', 'NestJS', 'ASP.NET MVC']).join(', '), color: 'var(--job-kurtosys-bg)' },
  { title: 'Interface', detail: pick('Frontend', ['Vue.js', 'Nuxt', 'Angular', 'React']).join(', '), color: 'var(--job-superbalist-bg)' },
  { title: 'Delivery', detail: pick('Tools & platforms', ['Docker', 'Azure', 'Google Cloud']).join(', '), color: 'var(--job-ioco-bg)' }
]
</script>

<template>
  <div>
    <!-- Hero: an isometric stack of the layers I build -->
    <section
      id="hero"
      data-narrate="hero"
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

    <!-- The span: a stepped section, one block per year rising in a wave -->
    <section
      v-depth
      data-narrate="span"
      class="bp-section as-shape as-shape--step as-span"
      aria-labelledby="span-title"
    >
      <div class="bp-shell">
        <div class="as-span-top">
          <h2
            id="span-title"
            class="as-span-figure"
          >
            {{ span }} years
          </h2>
          <p class="bp-lead as-span-lead">
            {{ profile.intro }}
          </p>
        </div>
        <div
          class="as-beam"
          aria-hidden="true"
        >
          <div class="as-beam-rig">
            <div
              v-for="(b, i) in years"
              :key="b.y"
              class="as-slab as-tinted as-beam-block"
              :style="{ '--i': i, '--n': years.length, '--c': `var(--job-${b.brand}-bg)`, '--shade': b.shade }"
            >
              <div class="as-face as-top" />
              <div class="as-face as-front" />
              <div class="as-face as-side" />
            </div>
          </div>
        </div>
        <div
          class="as-dim"
          aria-hidden="true"
        >
          <span class="bp-num">{{ first }}</span>
          <span class="as-dim-line" />
          <span class="bp-num">{{ now }}</span>
        </div>
      </div>
    </section>

    <!-- Work: a slanted slab, the modules set out as a staircase -->
    <section
      id="work"
      data-narrate="work"
      class="bp-section as-shape as-shape--slant as-work"
      aria-labelledby="work-title"
    >
      <div class="bp-shell">
        <div class="as-work-head">
          <h2 id="work-title">
            Selected work
          </h2>
          <p>Three case studies, newest first: what each team needed, and the part I built.</p>
        </div>
        <ol class="as-deck">
          <li
            v-for="(c, i) in caseStudies"
            :key="c.slug"
            v-depth
            :class="`as-deck-card as-job--${c.brand}`"
            :style="{ '--i': i }"
          >
            <div class="as-deck-inner">
              <div class="as-deck-copy">
                <p class="as-deck-meta">
                  <span class="bp-num">{{ pad(i + 1) }} of {{ pad(caseStudies.length) }}</span>
                  <span>{{ c.period }}</span>
                </p>
                <h3 class="as-deck-company">
                  {{ c.company }}
                </h3>
                <p class="as-deck-title">
                  {{ c.title }}
                </p>
                <p class="as-deck-summary">
                  {{ c.summary }}
                </p>
                <ul class="as-deck-stats">
                  <li
                    v-for="st in c.stats"
                    :key="st.label"
                  >
                    <b>{{ st.value }}</b>
                    <span>{{ st.label }}</span>
                  </li>
                </ul>
                <NuxtLink
                  :to="`/work/${c.slug}`"
                  class="as-deck-link"
                >
                  Read the {{ c.company }} case study
                </NuxtLink>
              </div>
              <div
                class="as-deck-object as-drift"
                style="--d: -60"
              >
                <JobObject
                  :kind="c.brand"
                  :year="Number.parseInt(c.period.replace(/^\D+/, ''), 10)"
                />
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- What I do: a notched section, the three pillars standing on rising steps -->
    <section
      id="about"
      data-narrate="what"
      class="bp-section as-shape as-shape--notch as-what"
      aria-labelledby="what-title"
    >
      <div class="bp-shell as-what-grid">
        <div class="as-what-copy">
          <h2 id="what-title">
            What I do
          </h2>
          <p
            v-for="p in whatIDo.paragraphs"
            :key="p"
          >
            {{ p }}
          </p>
        </div>
        <ul class="as-stairs">
          <li
            v-for="(p, i) in whatIDo.pillars"
            :key="p.title"
            :style="{ '--i': i }"
          >
            <div
              class="as-step"
              aria-hidden="true"
            >
              <div class="as-step-rig">
                <div class="as-slab as-step-slab">
                  <div class="as-face as-top" />
                  <div class="as-face as-front" />
                  <div class="as-face as-side" />
                </div>
              </div>
            </div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- How I work with Claude: three steps on a cobalt rail, the human at the end of it -->
    <section
      id="ai"
      data-narrate="ai"
      class="bp-section as-ai"
      aria-labelledby="ai-title"
    >
      <div class="bp-shell">
        <div class="bp-head">
          <h2 id="ai-title">
            {{ aiWorkflow.title }}
          </h2>
          <p>{{ aiWorkflow.intro }}</p>
        </div>
        <ol class="as-ai-steps">
          <li
            v-for="(st, i) in aiWorkflow.steps"
            :key="st.title"
            v-reveal="i * 0.08"
          >
            <span class="as-ai-num bp-num">{{ pad(i + 1) }}</span>
            <h3>{{ st.title }}</h3>
            <p>{{ st.text }}</p>
          </li>
        </ol>
        <p class="as-ai-principle">
          {{ aiWorkflow.principle }}
        </p>
      </div>
    </section>

    <!-- Experience: a long road, each job in its own colours -->
    <section
      id="experience"
      class="as-experience"
      aria-labelledby="exp-title"
    >
      <div class="bp-shell as-exp-head">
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
      <JobRoad />
    </section>

    <!-- Toolkit: a ridged section, each group a stack of tiles, one per tool -->
    <section
      id="toolkit"
      data-narrate="toolkit"
      class="bp-section as-shape as-shape--ridge as-toolkit"
      aria-labelledby="tools-title"
    >
      <div class="bp-shell">
        <div class="as-toolkit-head">
          <h2 id="tools-title">
            Toolkit
          </h2>
          <p>What I reach for day to day, and what I’ve shipped with before.</p>
        </div>
        <ul class="as-stacks">
          <li
            v-for="g in skills"
            :key="g.group"
            class="as-techstack"
          >
            <div
              class="as-techstack-pile"
              aria-hidden="true"
            >
              <div class="as-techstack-rig">
                <div
                  v-for="(item, i) in g.items"
                  :key="item"
                  class="as-slab as-tile"
                  :style="{ '--i': i }"
                >
                  <div class="as-face as-top">
                    <span class="as-tile-name">{{ item }}</span>
                  </div>
                  <div class="as-face as-front" />
                  <div class="as-face as-side" />
                </div>
              </div>
            </div>
            <h3>{{ g.group }}</h3>
            <p class="as-techstack-items">
              {{ g.items.join(', ') }}
            </p>
          </li>
        </ul>
        <p class="as-cert">
          <span class="bp-label">Certification</span> {{ certifications.join(', ') }}
        </p>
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

/* span: the figure over its lead, then a beam of year blocks rising in a wave */
.as-span { --shape-bg: var(--color-paper-2); padding-top: calc(var(--section-gap-s) + 32px); }
.as-span-top { display: grid; gap: var(--space-lg) var(--gap-columns); align-items: end; }
@media (min-width: 60rem) { .as-span-top { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); } }
.as-span-figure { font-size: clamp(4.5rem, 12vw, 11rem); line-height: 0.85; max-width: none; font-variant-numeric: tabular-nums; }
.as-span-lead { max-width: 52ch; }
.as-beam { position: relative; height: 170px; margin-top: var(--space-xl); }
.as-beam-rig { position: absolute; left: 4%; top: 60px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }
.as-beam-block { --w: clamp(36px, 5vw, 64px); --h: calc(var(--w) * (0.4 + var(--i) * 0.12)); --t: var(--h); width: var(--w); height: var(--w);
  left: calc(var(--i) * var(--w) * 0.8); top: calc(var(--i) * var(--w) * 0.8); transform: translateZ(var(--t)); }
@media (prefers-reduced-motion: no-preference) {
  /* the road builds as you scroll: --b runs 0 to 1 as the section comes up to the middle of the screen,
   * and each year's block rises out of the beam in turn, the first year first */
  html:not(.motion-paused) .as-beam-block {
    --b: clamp(0, (var(--p, 0) + 0.7) / 0.6, 1);
    --k: clamp(0, var(--b) * (var(--n) + 1) - var(--i), 1);
    --t: calc(var(--h) * max(var(--k), 0.05));
  }
}
.as-dim { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-sm); margin-top: var(--space-lg); }
.as-dim-line { position: relative; height: var(--rule-hair); background: var(--color-ink); }
.as-dim-line::before, .as-dim-line::after { content: ""; position: absolute; top: calc(var(--tick) / -2); width: var(--rule-hair); height: var(--tick); background: var(--color-ink); transform: rotate(45deg); }
.as-dim-line::before { left: 0; }
.as-dim-line::after { right: 0; }

/* work: the slanted slab, the case studies as cards that stack on each other as you scroll */
.as-work { --shape-bg: var(--color-face-top); padding-block: calc(var(--section-gap-s) + 48px); }
.as-work-head { display: grid; gap: var(--space-sm); max-width: 40rem; margin-bottom: var(--space-2xl); }
.as-work-head h2 { font-size: var(--text-section); }
.as-deck { display: grid; gap: var(--space-3xl); margin: 0; padding: 0; list-style: none; }
.as-deck-card { position: sticky; top: calc(var(--ui-header-height) + var(--space-lg) + var(--i) * var(--space-lg)); }
.as-deck-inner { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: center; min-height: min(78vh, 680px); padding: var(--space-2xl) var(--space-2xl);
  background: var(--job-bg); color: var(--job-ink); border: var(--rule-heavy) solid var(--color-face-edge); box-shadow: 10px 10px 0 var(--color-face-edge); transform-origin: 50% 0; }
@media (min-width: 56rem) { .as-deck-inner { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); } }
@media (prefers-reduced-motion: no-preference) {
  /* once a card has passed the middle it sinks back a little as the next one covers it */
  html:not(.motion-paused) .as-deck-inner { transform: scale(calc(1 - clamp(0, var(--p, 0) - 0.15, 0.6) * 0.12)); }
}
.as-deck-copy { display: grid; gap: var(--space-sm); align-content: center; }
.as-deck-meta { display: flex; justify-content: space-between; gap: var(--space-md); font-size: var(--text-sm); font-weight: 500; color: var(--job-muted); }
.as-deck-meta .bp-num { color: inherit; }
.as-deck-company { font-size: clamp(2.5rem, 5vw, 4.5rem); line-height: 0.95; color: var(--job-ink); }
.as-deck-title { font: 600 var(--text-xl)/1.25 var(--font-display); color: var(--job-ink); max-width: 28ch; }
.as-deck-summary { color: var(--job-ink); max-width: 52ch; }
.as-deck-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-md); margin: var(--space-sm) 0 0; padding: var(--space-md) 0 0; list-style: none;
  border-top: var(--rule-hair) solid color-mix(in oklab, var(--job-ink) 35%, transparent); }
.as-deck-stats li { display: grid; gap: var(--space-2xs); align-content: start; min-width: 0; }
.as-deck-stats b { font: 700 clamp(1.25rem, 2vw, 1.75rem)/1.05 var(--font-display); color: var(--job-ink); overflow-wrap: break-word; }
.as-deck-stats span { font-size: var(--text-sm); color: var(--job-muted); }
.as-deck-link { justify-self: start; margin-top: var(--space-sm); color: var(--job-ink); font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.25em; }
.as-deck-link:hover { text-decoration-color: transparent; }
.as-deck-link:focus-visible { outline: 2px solid var(--job-ink); outline-offset: 4px; }
.as-deck-object { position: relative; }
@media (max-width: 40rem) {
  .as-deck-card { position: static; }
  .as-deck-inner { padding: var(--space-xl) var(--space-lg); min-height: auto; }
  .as-deck-stats { grid-template-columns: minmax(0, 1fr); }
}

/* what I do: copy on the left, three pillars standing on rising steps */
.as-what { --shape-bg: var(--color-paper-2); padding-top: calc(var(--section-gap-s) + 24px); }
.as-what-grid { display: grid; gap: var(--space-2xl) var(--gap-columns); align-items: end; }
@media (min-width: 64rem) { .as-what-grid { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); } }
.as-what-copy { display: grid; gap: var(--space-md); }
.as-what-copy h2 { font-size: var(--text-section); margin-bottom: var(--space-sm); }
.as-stairs { display: grid; gap: var(--space-xl) var(--gap-columns); margin: 0; padding: 0; list-style: none; align-items: end; }
@media (min-width: 48rem) { .as-stairs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.as-stairs li { display: grid; gap: var(--space-xs); align-content: end; }
.as-stairs h3 { font-size: var(--text-lg); }
.as-step { position: relative; height: calc(120px + var(--i) * 56px); }
.as-step-rig { position: absolute; left: 40%; top: 50px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }
.as-step-slab { --w: 92px; --t: calc(30px + var(--i) * 56px); left: -46px; top: -46px; width: var(--w); height: var(--w); }
.as-stairs li:nth-child(2) .as-step-slab { --color-face-top: var(--color-face-left); }
.as-stairs li:nth-child(3) .as-step-slab { --color-face-top: var(--color-teal); }
@media (max-width: 48rem) {
  .as-step { height: 110px; }
  .as-step-slab { --t: 40px; }
}

/* how I work with Claude: three steps on a rail, then the line that matters */
.as-ai { padding-block: var(--section-gap-s); }
.as-ai-steps { position: relative; display: grid; gap: var(--space-xl) var(--gap-columns); margin: 0; padding: 0; list-style: none; counter-reset: none; }
@media (min-width: 56rem) { .as-ai-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.as-ai-steps li { position: relative; display: grid; gap: var(--space-sm); align-content: start; padding: var(--space-lg); background: var(--color-paper);
  border: var(--rule-heavy) solid var(--color-ink); box-shadow: 6px 6px 0 var(--color-teal); }
.as-ai-steps h3 { font-size: var(--text-xl); }
.as-ai-num { display: inline-grid; place-items: center; width: 40px; height: 40px; background: var(--color-teal); color: var(--color-teal-ink); font-family: var(--font-display); font-weight: 700; }
/* the arrows between the steps */
@media (min-width: 56rem) {
  .as-ai-steps li + li::before { content: ""; position: absolute; top: 40px; right: calc(100% + 4px); width: calc(var(--gap-columns) - 8px); height: var(--rule-heavy); background: var(--color-ink); }
}
.as-ai-principle { margin-top: var(--space-2xl); max-width: 36ch; padding-left: var(--space-lg); border-left: 6px solid var(--color-teal);
  font: 700 var(--text-2xl)/1.2 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); text-wrap: balance; }

/* experience: the heading, then the road runs full width */
.as-experience { padding-top: var(--section-gap-s); }
.as-exp-head { display: grid; gap: var(--space-md) var(--gap-columns); margin-bottom: var(--space-2xl); }
@media (min-width: 60rem) { .as-exp-head { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); align-items: end; } }
.as-exp-head h2 { font-size: var(--text-section); }
.as-exp-head p { max-width: 48ch; }

/* toolkit: a pile of tiles per group, one tile per tool */
.as-toolkit { --shape-bg: var(--color-petrol); color: var(--color-petrol-muted); padding-top: calc(var(--section-gap-s) + 40px); }
.as-toolkit h2, .as-toolkit h3 { color: var(--color-petrol-ink); }
.as-toolkit-head { display: grid; gap: var(--space-sm); justify-items: center; text-align: center; margin-bottom: var(--space-2xl); }
.as-toolkit-head h2 { font-size: var(--text-section); }
.as-stacks { display: grid; gap: var(--space-2xl) var(--gap-columns); margin: 0; padding: 0; list-style: none; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); align-items: end; }
.as-techstack { display: grid; gap: var(--space-xs); align-content: end; }
.as-techstack-pile { position: relative; height: 300px; }
.as-techstack-rig { position: absolute; left: 50%; bottom: 70px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }
.as-tile { --w: 120px; --t: 9px; --lift: 13px; left: -60px; top: -60px; width: var(--w); height: var(--w); transform: translateZ(calc(var(--i) * var(--lift)));
  transition: transform var(--dur-long) var(--ease-out); }
.as-tile:nth-child(odd) { --color-face-top: var(--color-teal); }
.as-tile-name { position: absolute; left: 10px; bottom: 8px; right: 8px; font: 600 var(--text-sm)/1.1 var(--font-display); color: var(--color-petrol); opacity: 0; }
.as-tile:nth-child(odd) .as-tile-name { color: var(--color-teal-ink); }
.as-tile:last-child .as-tile-name { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  /* pointing at a pile fans it open */
  html:not(.motion-paused) .as-techstack:hover .as-tile { --lift: 22px; }
}
.as-techstack-items { font-size: var(--text-sm); color: var(--color-petrol-muted); }
@media (max-width: 40rem) { .as-techstack-pile { height: 240px; } .as-tile { --lift: 10px; } }
.as-cert { margin-top: var(--space-2xl); padding-top: var(--space-md); border-top: var(--rule-hair) solid var(--color-petrol-muted); color: var(--color-petrol-ink); }
.as-cert .bp-label { display: block; color: var(--color-petrol-muted); }
</style>
