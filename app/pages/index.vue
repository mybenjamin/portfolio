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
const ticks = timeline.map(c => ({ year: startYear(c.period), at: ((startYear(c.period) - first) / span) * 100 }))

/* the hero drawing's read-out, in words */
const layers: Record<string, string> = {
  rest: 'All three',
  ui: 'UI, Nuxt',
  bff: 'BFF, NestJS',
  apis: 'Internal APIs'
}
const layer = ref('rest')
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      id="hero"
      class="bp-hero"
      aria-labelledby="hero-title"
    >
      <div class="bp-shell bp-hero-grid">
        <div class="bp-hero-copy">
          <h1 id="hero-title">
            Fast, accessible front-ends
          </h1>
          <p class="bp-lead bp-hero-lead">
            Software engineer in Cape Town. {{ profile.availability }}.
          </p>
          <div class="bp-actions bp-hero-actions">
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

        <figure class="bp-fig bp-hero-fig">
          <div class="bp-grid bp-hero-stage">
            <HairlineStage
              name="stack"
              label="An isometric drawing of the Superbalist storefront in three layers: internal APIs, the NestJS BFF and the Nuxt UI. Point at a layer to open the stack there."
              @read="layer = $event"
            />
          </div>
          <dl class="bp-block bp-hero-block">
            <div>
              <dt>Drawing</dt>
              <dd>Superbalist storefront</dd>
            </div>
            <div>
              <dt>Layer</dt>
              <dd aria-live="polite">
                {{ layers[layer] ?? layer }}
              </dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd class="bp-num">
                {{ caseStudies[0]!.stats[0]!.value }} users
              </dd>
            </div>
          </dl>
          <figcaption class="bp-sr">
            Point at a layer to open the stack there.
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- The span of the career, measured -->
    <section
      class="bp-section bp-band"
      aria-labelledby="span-title"
    >
      <div class="bp-shell">
        <h2
          id="span-title"
          class="bp-span-figure"
        >
          {{ span }} years
        </h2>
        <div
          v-reveal
          class="bp-dim bp-span-dim"
          aria-hidden="true"
        />
        <div class="bp-dim-ends">
          <span class="bp-num">{{ first }}</span>
          <span class="bp-num">{{ now }}</span>
        </div>
        <p class="bp-lead bp-span-lead">
          {{ profile.intro }}
        </p>
      </div>
    </section>

    <!-- Work -->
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
        <table class="bp-register bp-work">
          <thead>
            <tr>
              <th scope="col">
                No.
              </th>
              <th scope="col">
                Project
              </th>
              <th scope="col">
                Field
              </th>
              <th scope="col">
                Years
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(c, i) in caseStudies"
              :key="c.slug"
              :class="`bp-row-link brand-${c.brand}`"
            >
              <td class="bp-num">
                {{ pad(i + 1) }}
              </td>
              <td>
                <h3 class="bp-work-company">
                  <NuxtLink :to="`/work/${c.slug}`">
                    <span
                      :class="`brand-${c.brand} bp-swatch`"
                      aria-hidden="true"
                    />{{ c.company }}
                  </NuxtLink>
                </h3>
                <p class="bp-work-title">
                  {{ c.title }}
                </p>
              </td>
              <td class="bp-work-field">
                {{ c.category }}
              </td>
              <td class="bp-work-years">
                {{ c.period }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- What I do -->
    <section
      id="about"
      class="bp-section"
      aria-labelledby="what-title"
    >
      <div class="bp-shell">
        <div class="bp-head bp-head--top">
          <h2 id="what-title">
            What I do
          </h2>
          <div class="bp-what-copy">
            <p
              v-for="p in whatIDo.paragraphs"
              :key="p"
            >
              {{ p }}
            </p>
          </div>
        </div>
        <ul class="bp-elevation">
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

    <!-- Experience -->
    <section
      id="experience"
      class="bp-section bp-band"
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

        <div
          class="bp-run"
          aria-hidden="true"
        >
          <div class="bp-dim" />
          <span
            v-for="t in ticks"
            :key="t.year"
            class="bp-run-tick"
            :style="{ left: `${t.at}%` }"
          >
            <span class="bp-num">{{ t.year }}</span>
          </span>
        </div>

        <ol class="bp-stages">
          <li
            v-for="c in timeline"
            :key="c.company"
            :class="`bp-brand-card brand-${c.brand}`"
          >
            <span class="bp-num bp-stage-years">{{ c.period }}</span>
            <h3>{{ c.company }}</h3>
            <p class="bp-stage-title">
              {{ c.title }}
            </p>
            <p class="bp-label">
              Picked up: {{ c.pickedUp }}
            </p>
          </li>
        </ol>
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
        <table class="bp-register bp-tools">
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
                class="bp-tools-group"
              >
                {{ g.group }}
              </th>
              <td>{{ g.items.join(', ') }}</td>
            </tr>
            <tr>
              <th
                scope="row"
                class="bp-tools-group"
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
/* hero: copy on the left, the drawing on the right; one screen at 1280 x 800 */
.bp-hero { padding: var(--space-2xl) 0 var(--section-gap-s); }
.bp-hero-grid { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: center; }
@media (min-width: 60rem) {
  .bp-hero-grid { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); }
  .bp-hero { min-height: calc(100svh - var(--ui-header-height)); display: grid; align-items: center; padding-block: var(--space-xl); }
}
.bp-hero h1 { text-wrap: balance; font-size: clamp(2.75rem, 4.6vw + 0.5rem, 5rem); max-width: 11ch; border-top: var(--rule-hair) solid var(--color-rule); padding-top: var(--space-lg); }
.bp-hero-lead { margin-top: var(--space-lg); }
.bp-hero-actions { margin-top: var(--space-xl); }
.bp-hero-fig { margin: 0; padding: var(--sheet-inset); }
.bp-hero-stage { max-width: 520px; margin-inline: auto; }
.bp-hero-block { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: var(--space-md); }
@media (max-width: 30rem) { .bp-hero-block { grid-template-columns: minmax(0, 1fr); } }

/* the span */
.bp-span-figure { font-size: clamp(4rem, 12vw, 10rem); line-height: 0.9; max-width: none; font-variant-numeric: tabular-nums; }
.bp-span-dim { margin-top: var(--space-xl); }
.bp-span-lead { margin-top: var(--space-xl); max-width: 52ch; }

/* work register */
.bp-work-company { font-size: var(--text-title); }
.bp-work-company a { color: inherit; text-decoration: none; }
.bp-work-title { margin-top: var(--space-2xs); color: var(--color-ink-2); max-width: 44ch; }
.bp-work-field, .bp-work-years { color: var(--color-ink-2); font-size: var(--text-sm); }
.bp-work td:first-child { width: 4.5rem; }
@media (max-width: 48rem) {
  .bp-work thead { display: none; }
  .bp-work tr { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr); border-top: var(--rule-hair) solid var(--color-rule-2); }
  .bp-work td { border: 0 !important; padding-block: var(--space-xs); }
  .bp-work td:first-child { grid-row: span 3; width: auto; padding-top: var(--space-md); }
  .bp-work td:nth-child(2) { padding-top: var(--space-md); }
  .bp-work td:last-child { padding-bottom: var(--space-md); }
}

/* what I do: three elevations parted by heavy lines */
.bp-what-copy { display: grid; gap: var(--space-md); }
.bp-elevation { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; border-top: var(--rule-heavy) solid var(--color-rule); }
.bp-elevation li { padding: var(--space-lg) 0; display: grid; gap: var(--space-xs); align-content: start; }
.bp-elevation li + li { border-top: var(--rule-hair) solid var(--color-rule-2); }
@media (min-width: 48rem) {
  .bp-elevation { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bp-elevation li { padding: var(--space-lg) var(--space-lg) 0; }
  .bp-elevation li:first-child { padding-left: 0; }
  .bp-elevation li + li { border-top: 0; border-left: var(--rule-heavy) solid var(--color-rule); }
}

/* experience: one measured run, then the stages */
.bp-run { position: relative; margin-top: var(--space-2xl); padding-top: var(--space-xl); }
.bp-run-tick { position: absolute; top: 0; transform: translateX(-50%); }
.bp-run-tick::after { content: ""; position: absolute; left: 50%; top: calc(var(--space-xl) - var(--space-sm)); width: var(--rule-hair); height: var(--space-lg); background: var(--color-rule); }
.bp-run-tick:first-of-type { transform: none; }
.bp-run-tick:first-of-type::after { left: 0; }
.bp-stages { display: grid; gap: var(--space-xl) var(--gap-columns); margin: var(--space-xl) 0 0; padding: 0; list-style: none; }
@media (min-width: 48rem) { .bp-stages { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .bp-stages { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.bp-stages li { display: grid; gap: var(--space-xs); align-content: start; }
.bp-stage-years { font-size: var(--text-sm); }
.bp-stage-title { color: var(--color-ink-2); }
@media (max-width: 40rem) { .bp-run { display: none; } }

/* toolkit */
.bp-tools th.bp-tools-group { width: 28%; padding: var(--space-md); font-size: var(--text-md); font-weight: 500; color: var(--color-ink); border-bottom: 0; border-top: var(--rule-hair) solid var(--color-rule-2); vertical-align: top; }
.bp-tools td { color: var(--color-ink-2); }
</style>
