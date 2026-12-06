<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, toggle } = useMotion()
const route = useRoute()
const open = ref(false)

const links = [
  { label: 'Work', to: '/#work', match: (p: string) => p.startsWith('/work') },
  { label: 'Experience', to: '/#experience', match: () => false },
  { label: 'About', to: '/about', match: (p: string) => p === '/about' }
]

watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <header class="bp-header">
    <div class="bp-shell bp-header-row">
      <NuxtLink
        to="/"
        class="bp-wordmark"
      >
        {{ profile.name }}
      </NuxtLink>

      <nav
        aria-label="Main"
        class="bp-nav"
      >
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="bp-nav-link"
          :aria-current="l.match(route.path) ? 'page' : undefined"
        >
          {{ l.label }}
        </NuxtLink>
        <button
          type="button"
          class="bp-nav-link"
          :aria-pressed="paused"
          @click="toggle"
        >
          {{ paused ? 'Play motion' : 'Pause motion' }}
        </button>
        <a
          :href="`mailto:${profile.email}`"
          class="bp-btn bp-btn--small"
        >Email me</a>
      </nav>

      <button
        type="button"
        class="bp-btn bp-btn--small bp-menu-button"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>
    </div>

    <nav
      v-show="open"
      id="mobile-menu"
      aria-label="Mobile"
      class="bp-mobile"
    >
      <div class="bp-shell">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="bp-mobile-link"
          :aria-current="l.match(route.path) ? 'page' : undefined"
          @click="open = false"
        >
          {{ l.label }}
        </NuxtLink>
        <div class="bp-mobile-foot">
          <a
            :href="`mailto:${profile.email}`"
            class="bp-btn bp-btn--primary"
          >Email me</a>
          <button
            type="button"
            class="bp-btn"
            :aria-pressed="paused"
            @click="toggle"
          >
            {{ paused ? 'Play motion' : 'Pause motion' }}
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<style>
.bp-header { position: sticky; top: 0; z-index: var(--z-sticky-nav); background: var(--color-paper); border-bottom: var(--rule-heavy) solid var(--color-ink); }
.bp-header-row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-lg); height: var(--ui-header-height); }
.bp-wordmark { display: inline-flex; align-items: center; gap: var(--space-sm); font: 700 var(--text-lg)/1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); text-decoration: none; }
.bp-wordmark::before { content: ""; width: 16px; height: 16px; background: var(--color-teal); box-shadow: 3px 3px 0 var(--color-face-edge); }
.bp-wordmark:focus-visible, .bp-nav-link:focus-visible, .bp-mobile-link:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 4px; }
.bp-nav { display: none; align-items: center; gap: var(--space-lg); }
.bp-nav-link { white-space: nowrap; padding: var(--space-xs) 0; background: none; border: 0; color: var(--color-ink-2); font: 500 var(--text-sm)/1 var(--font-body); text-decoration: none; cursor: pointer;
  text-underline-offset: 0.45em; transition: color var(--dur-short) var(--ease-out); }
.bp-nav-link:hover { color: var(--color-ink); text-decoration: underline; text-decoration-thickness: 1px; }
.bp-nav-link[aria-current="page"] { color: var(--color-ink); text-decoration: underline; text-decoration-thickness: 2px; text-decoration-color: var(--color-teal); }
.bp-menu-button { display: inline-flex; }
@media (min-width: 48rem) {
  .bp-nav { display: flex; }
  .bp-menu-button, .bp-mobile { display: none !important; }
}
.bp-mobile { border-top: var(--rule-hair) solid var(--color-rule-2); padding-bottom: var(--space-lg); }
.bp-mobile-link { display: block; padding: var(--space-md) 0; border-bottom: var(--rule-hair) solid var(--color-rule-2); font: 700 var(--text-xl)/1.2 var(--font-display); color: var(--color-ink); text-decoration: none; }
.bp-mobile-foot { display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-top: var(--space-lg); }
</style>
