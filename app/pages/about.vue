<script setup lang="ts">
import { certifications, chapters, lookingFor, profile, skills } from '~/data/site'

useSeoMeta({
  title: 'About',
  ogTitle: `About · ${profile.name}`,
  description: `How ${profile.name} got here: eight years of frontend and full stack work in Cape Town.`
})
</script>

<template>
  <div>
    <header class="bp-section bp-about-head">
      <div class="bp-shell bp-about-grid">
        <h1>How I got here</h1>
        <div class="bp-about-intro">
          <p class="bp-lead">
            I’m {{ profile.name }}, a {{ profile.role.toLowerCase() }} in {{ profile.location }}.
          </p>
          <p>I started in consulting, building Vue front-ends and admin tools for clients, and moved into product teams where I could own what I build. Each chapter below added something I still use every day.</p>
        </div>
      </div>
    </header>

    <section
      class="bp-section"
      aria-labelledby="longer"
    >
      <div class="bp-shell">
        <h2
          id="longer"
          class="bp-about-h2"
        >
          The longer version
        </h2>
        <ol class="bp-chapters">
          <li
            v-for="c in chapters"
            :key="c.company"
            v-depth
            class="bp-chapter"
            :style="{ '--color-chapter-edge': `var(--chapter-${c.brand})` }"
          >
            <div class="bp-chapter-meta">
              <span class="bp-num bp-chapter-label">{{ c.label }}</span>
              <span class="bp-num bp-chapter-years">{{ c.period }}</span>
            </div>
            <div class="bp-chapter-main">
              <p class="bp-label">
                <span
                  :class="`brand-${c.brand} bp-swatch`"
                  aria-hidden="true"
                />{{ c.company }}, {{ c.role.toLowerCase() }}
              </p>
              <h3>{{ c.title }}</h3>
              <p
                v-for="b in c.body"
                :key="b"
              >
                {{ b }}
              </p>
            </div>
            <dl class="bp-block bp-chapter-picked">
              <div>
                <dt>Picked up</dt>
                <dd>{{ c.pickedUp }}</dd>
              </div>
            </dl>
          </li>
        </ol>
      </div>
    </section>

    <section
      class="bp-section as-petrol"
      aria-labelledby="next-title"
    >
      <div class="bp-shell">
        <h2
          id="next-title"
          class="bp-about-h2"
        >
          What I’m looking for
        </h2>
        <div class="bp-block bp-about-block">
          <div>
            <span class="bp-cell-label">Next role</span>
            <ul class="bp-ticks bp-about-list">
              <li
                v-for="l in lookingFor"
                :key="l"
              >
                {{ l }}
              </li>
            </ul>
          </div>
          <div>
            <span class="bp-cell-label">Day to day</span>
            <p class="bp-footer-value">
              {{ skills[0]!.items.slice(0, 4).join(', ') }} and {{ skills[1]!.items[0] }}, plus {{ skills[2]!.items.slice(0, 2).join(' and ') }} when a feature needs it.
            </p>
            <span class="bp-cell-label bp-about-gap">Certification</span>
            <p
              v-for="c in certifications"
              :key="c"
              class="bp-footer-value"
            >
              {{ c }}
            </p>
          </div>
          <div class="bp-about-actions">
            <span class="bp-cell-label">Next steps</span>
            <div class="bp-actions">
              <a
                :href="profile.resume"
                target="_blank"
                class="bp-btn bp-btn--primary"
              >Download résumé, PDF</a>
              <NuxtLink
                to="/#work"
                class="bp-btn"
              >
                See my work
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>

<style>
.bp-about-head { padding-top: var(--space-3xl); }
.bp-about-grid { display: grid; gap: var(--space-xl) var(--gap-columns); align-items: end; }
@media (min-width: 64rem) { .bp-about-grid { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); } }
.bp-about-grid h1 { font-size: var(--text-display); }
.bp-about-intro { display: grid; gap: var(--space-md); }
.bp-about-h2 { font-size: var(--text-section); margin-bottom: var(--space-xl); }

/* chapters as floors: each a slab of the sheet, the newest on top */
.bp-chapters { display: grid; gap: var(--space-lg); margin: 0; padding: 0; list-style: none; }
.bp-chapter { display: grid; gap: var(--space-md) var(--gap-columns); padding: var(--space-xl) var(--space-lg); background: var(--color-paper); border: var(--rule-hair) solid var(--color-rule);
  box-shadow: 8px 8px 0 var(--color-chapter-edge, var(--color-face-edge)); }
@media (min-width: 64rem) { .bp-chapter { grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr); } }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .bp-chapter { transform: translate3d(calc(max(var(--p, 0) * -1, 0) * 60px), calc(max(var(--p, 0) * -1, 0) * -40px), 0); }
}
.bp-chapter-meta { display: flex; gap: var(--space-md); align-items: baseline; }
@media (min-width: 64rem) { .bp-chapter-meta { flex-direction: column; gap: var(--space-xs); } }
.bp-chapter-label { font: 700 var(--text-3xl)/1 var(--font-display); }
.bp-chapter-years { font-size: var(--text-sm); color: var(--color-ink-2); }
.bp-chapter-main { display: grid; gap: var(--space-sm); }
.bp-chapter-main h3 { font-size: var(--text-xl); }
.bp-chapter-picked { align-self: start; grid-template-columns: minmax(0, 1fr); }

.bp-about-block { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 64rem) { .bp-about-block { grid-template-columns: minmax(0, 5fr) minmax(0, 4fr) minmax(0, 3fr); } }
.bp-about-list { margin-top: var(--space-sm); color: var(--color-petrol-ink); }
.bp-about-block .bp-footer-value { color: var(--color-petrol-ink); }
.bp-about-gap { margin-top: var(--space-lg); }
.bp-about-actions .bp-actions { margin-top: var(--space-sm); flex-direction: column; align-items: flex-start; }
</style>
