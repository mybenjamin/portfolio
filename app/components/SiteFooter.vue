<script setup lang="ts">
import { profile } from '~/data/site'

const year = new Date().getFullYear()
const explore = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'About', to: '/about' }
]
</script>

<template>
  <footer class="bp-footer">
    <div class="bp-shell">
      <p class="bp-footer-mark">
        {{ profile.name }}
      </p>
      <div class="bp-block bp-footer-block">
        <div>
          <span class="bp-cell-label">Role</span>
          <p class="bp-footer-value">
            {{ profile.role }}, {{ profile.focus.toLowerCase() }}
          </p>
          <p class="bp-footer-value">
            {{ profile.location }}
          </p>
        </div>
        <nav aria-label="Footer">
          <span class="bp-cell-label">On this site</span>
          <ul class="bp-footer-list">
            <li
              v-for="l in explore"
              :key="l.to"
            >
              <NuxtLink
                :to="l.to"
                class="bp-link"
              >
                {{ l.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <div>
          <span class="bp-cell-label">Elsewhere</span>
          <ul class="bp-footer-list">
            <li
              v-for="s in profile.socials"
              :key="s.to"
            >
              <a
                :href="s.to"
                target="_blank"
                rel="noopener"
                class="bp-link"
              >{{ s.label }}</a>
            </li>
          </ul>
        </div>
        <div>
          <span class="bp-cell-label">Contact</span>
          <ul class="bp-footer-list">
            <li>
              <a
                :href="`mailto:${profile.email}`"
                class="bp-link"
              >{{ profile.email }}</a>
            </li>
            <li>
              <a
                :href="profile.resume"
                target="_blank"
                class="bp-link"
              >Résumé, PDF</a>
            </li>
          </ul>
        </div>
      </div>
      <p class="bp-label bp-footer-small">
        Copyright {{ year }} {{ profile.name }}. Built with Nuxt.
      </p>
    </div>
  </footer>
</template>

<style>
.bp-footer { padding: var(--section-gap-s) 0 var(--space-xl); border-top: var(--rule-heavy) solid var(--color-rule); background: var(--color-paper-3); }
.bp-footer-mark { font: 600 clamp(2.5rem, 7vw, 6rem)/0.95 var(--font-display); letter-spacing: var(--tracking-display); text-transform: uppercase; color: var(--color-ink); overflow-wrap: break-word; min-width: 0; }
.bp-footer-block { margin-top: var(--space-xl); grid-template-columns: minmax(0, 1fr); }
@media (min-width: 40rem) { .bp-footer-block { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 64rem) { .bp-footer-block { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.bp-footer-value { margin-top: var(--space-2xs); color: var(--color-ink); }
.bp-footer-list { display: grid; gap: var(--space-2xs); margin: var(--space-2xs) 0 0; padding: 0; list-style: none; overflow-wrap: anywhere; }
.bp-footer-small { margin-top: var(--space-lg); }
</style>
