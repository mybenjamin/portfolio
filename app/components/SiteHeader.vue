<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, toggle } = useMotion()
const narration = useNarration()
const theme = useTheme()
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
        <button
          type="button"
          class="bp-icon-btn"
          :aria-pressed="theme.dark.value"
          :aria-label="theme.dark.value ? 'Switch to the light sheet' : 'Switch to the dark sheet'"
          :title="theme.dark.value ? 'Light sheet' : 'Dark sheet'"
          @click="theme.toggle"
        >
          <UIcon
            :name="theme.dark.value ? 'i-lucide-sun' : 'i-lucide-moon'"
            aria-hidden="true"
          />
        </button>
        <a
          :href="`mailto:${profile.email}`"
          class="bp-btn bp-btn--small"
        >Email me</a>
      </nav>

      <button
        type="button"
        :class="['bp-icon-btn bp-sound', { 'bp-sound--on': narration.speaking.value }]"
        :aria-pressed="!narration.muted.value"
        :aria-label="narration.muted.value ? 'Turn the narrator on' : 'Mute the narrator'"
        :title="narration.muted.value ? 'Narrator off' : 'Narrator on'"
        @click="narration.toggle"
      >
        <UIcon
          :name="narration.muted.value ? 'i-lucide-volume-x' : 'i-lucide-volume-2'"
          aria-hidden="true"
        />
      </button>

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
          <button
            type="button"
            class="bp-btn"
            :aria-pressed="theme.dark.value"
            @click="theme.toggle"
          >
            {{ theme.dark.value ? 'Light sheet' : 'Dark sheet' }}
          </button>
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
.bp-header-row { display: flex; align-items: center; gap: var(--space-md); height: var(--ui-header-height); }
.bp-wordmark { display: inline-flex; align-items: center; gap: var(--space-sm); font: 700 var(--text-lg)/1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); text-decoration: none; }
.bp-wordmark::before { content: ""; width: 16px; height: 16px; background: var(--color-teal); box-shadow: 3px 3px 0 var(--color-face-edge); }
.bp-wordmark:focus-visible, .bp-nav-link:focus-visible, .bp-mobile-link:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 4px; }
.bp-nav { display: none; align-items: center; gap: var(--space-lg); }
.bp-nav-link { white-space: nowrap; padding: var(--space-xs) 0; background: none; border: 0; color: var(--color-ink-2); font: 500 var(--text-sm)/1 var(--font-body); text-decoration: none; cursor: pointer;
  text-underline-offset: 0.45em; transition: color var(--dur-short) var(--ease-out); }
.bp-nav-link:hover { color: var(--color-ink); text-decoration: underline; text-decoration-thickness: 1px; }
.bp-nav-link[aria-current="page"] { color: var(--color-ink); text-decoration: underline; text-decoration-thickness: 2px; text-decoration-color: var(--color-teal); }
.bp-menu-button { display: inline-flex; }
.bp-header-row > .bp-nav, .bp-sound { margin-left: auto; }
@media (min-width: 48rem) { .bp-sound { margin-left: 0; } }
.bp-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; flex: none; padding: 0; background: none;
  border: var(--rule-hair) solid var(--color-rule-2); border-radius: var(--radius-card); color: var(--color-ink); cursor: pointer;
  transition: background-color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out); }
.bp-icon-btn:hover { background: var(--color-paper-3); border-color: var(--color-rule); }
.bp-icon-btn:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }
.bp-icon-btn .iconify { width: 20px; height: 20px; }
/* the sound button wears the accent while the narrator speaks */
.bp-sound--on { background: var(--color-teal); border-color: var(--color-teal); color: var(--color-teal-ink); }
.bp-sound--on:hover { background: var(--color-teal); }
@media (min-width: 48rem) {
  .bp-nav { display: flex; }
  .bp-menu-button, .bp-mobile { display: none !important; }
}
.bp-mobile { border-top: var(--rule-hair) solid var(--color-rule-2); padding-bottom: var(--space-lg); }
.bp-mobile-link { display: block; padding: var(--space-md) 0; border-bottom: var(--rule-hair) solid var(--color-rule-2); font: 700 var(--text-xl)/1.2 var(--font-display); color: var(--color-ink); text-decoration: none; }
.bp-mobile-foot { display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-top: var(--space-lg); }
</style>
