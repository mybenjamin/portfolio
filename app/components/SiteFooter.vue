<script setup lang="ts">
/**
 * The footer as a macOS Terminal window. As it scrolls into view the prompt
 * types the name, then the output prints a line at a time; how far it has
 * got follows how far down the page you are. Everything is in the page from
 * the start: with scripting off, motion paused, or focus moved into the
 * window (tabbing to a link), the whole output shows at once.
 */
import { profile } from '~/data/site'

const year = new Date().getFullYear()
const command = profile.name.toLowerCase().replace(/\s+/g, '-')

const lines = [
  { key: 'name', label: 'name' },
  { key: 'role', label: 'role' },
  { key: 'where', label: 'location' },
  { key: 'status', label: 'status' },
  { key: 'site', label: 'on-this-site', gap: true },
  { key: 'elsewhere', label: 'elsewhere' },
  { key: 'contact', label: 'contact' },
  { key: 'copy', label: '', gap: true }
]
const explore = [
  { label: 'work', to: '/#work' },
  { label: 'experience', to: '/#experience' },
  { label: 'about', to: '/about' }
]

const win = ref<HTMLElement>()
const { paused } = useMotion()
/* -1 until mounted: the server and no-JS page show everything */
const progress = ref(-1)
const done = ref(false)
let frame = 0

function update() {
  frame = 0
  const el = win.value
  if (!el || done.value) return
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  /* 0 when the window's top meets the bottom of the screen, 1 when its bottom is fully in view */
  const p = (vh - r.top) / (r.height + vh * 0.15)
  progress.value = Math.min(Math.max(p, 0), 1)
  if (progress.value >= 1) done.value = true
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}
function finish() {
  done.value = true
}

/* the first 30% of the travel types the command, the rest prints the output */
const typed = computed(() => {
  if (progress.value < 0 || done.value || paused.value) return command.length
  return Math.round(Math.min(progress.value / 0.3, 1) * command.length)
})
const shown = computed(() => {
  if (progress.value < 0 || done.value || paused.value) return lines.length + 1
  return progress.value < 0.3 ? 0 : Math.ceil(((progress.value - 0.3) / 0.6) * (lines.length + 1))
})

onMounted(() => {
  progress.value = 0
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
  <footer class="as-footer">
    <div class="bp-shell">
      <div
        ref="win"
        class="as-term"
        @focusin="finish"
      >
        <div
          class="as-term-bar"
          aria-hidden="true"
        >
          <span class="as-term-lights">
            <span class="as-term-light as-term-light--red" />
            <span class="as-term-light as-term-light--amber" />
            <span class="as-term-light as-term-light--green" />
          </span>
          <span class="as-term-title">{{ command }} — -zsh — 80×24</span>
        </div>

        <div class="as-term-screen">
          <p class="as-term-line">
            <span
              class="as-term-prompt"
              aria-hidden="true"
            >yusuf@cape-town <span class="as-term-path">~</span> %</span>
            <span aria-hidden="true">&nbsp;{{ command.slice(0, typed) }}</span><span
              v-if="typed < command.length"
              class="as-term-cursor"
              aria-hidden="true"
            />
            <span class="bp-sr">{{ profile.name }}</span>
          </p>

          <dl class="as-term-out">
            <template
              v-for="(l, i) in lines"
              :key="l.key"
            >
              <div
                :class="['as-term-row', { 'as-term-row--hidden': i >= shown, 'as-term-row--gap': l.gap }]"
              >
                <template v-if="l.key === 'copy'">
                  <dt class="bp-sr">
                    Copyright
                  </dt>
                  <dd class="as-term-note">
                    © {{ year }} {{ profile.name }}. Built with Nuxt.
                  </dd>
                </template>
                <template v-else>
                  <dt class="as-term-key">
                    {{ l.label }}
                  </dt>
                  <dd v-if="l.key === 'name'">
                    {{ profile.name }}
                  </dd>
                  <dd v-else-if="l.key === 'role'">
                    {{ profile.role }}, {{ profile.focus.toLowerCase() }}
                  </dd>
                  <dd v-else-if="l.key === 'where'">
                    {{ profile.location }}
                  </dd>
                  <dd v-else-if="l.key === 'status'">
                    <span class="as-term-ok">●</span> {{ profile.availability }}
                  </dd>
                  <dd
                    v-else-if="l.key === 'site'"
                    class="as-term-links"
                  >
                    <nav aria-label="Footer">
                      <NuxtLink
                        v-for="e in explore"
                        :key="e.to"
                        :to="e.to"
                        class="as-term-link"
                      >
                        {{ e.label }}
                      </NuxtLink>
                    </nav>
                  </dd>
                  <dd
                    v-else-if="l.key === 'elsewhere'"
                    class="as-term-links"
                  >
                    <a
                      v-for="s in profile.socials"
                      :key="s.to"
                      :href="s.to"
                      target="_blank"
                      rel="noopener"
                      class="as-term-link"
                    >{{ s.label.toLowerCase() }}</a>
                  </dd>
                  <dd
                    v-else-if="l.key === 'contact'"
                    class="as-term-links"
                  >
                    <a
                      :href="`mailto:${profile.email}`"
                      class="as-term-link"
                    >{{ profile.email }}</a>
                    <a
                      :href="profile.resume"
                      target="_blank"
                      class="as-term-link"
                    >résumé.pdf</a>
                  </dd>
                </template>
              </div>
            </template>
          </dl>

          <p
            :class="['as-term-line', { 'as-term-row--hidden': shown <= lines.length }]"
            aria-hidden="true"
          >
            <span class="as-term-prompt">yusuf@cape-town <span class="as-term-path">~</span> %</span>&nbsp;<span class="as-term-cursor" />
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style>
/* the desk the window sits on */
.as-footer { padding: var(--section-gap-s) 0; background: var(--term-desk); }
.as-term { max-width: 920px; margin-inline: auto; border-radius: 12px; overflow: hidden; background: var(--term-bg);
  box-shadow: 0 0 0 1px var(--term-rule), 0 40px 80px -30px rgb(0 0 0 / 0.8), 0 18px 36px -18px rgb(0 0 0 / 0.6); }

/* the title bar */
.as-term-bar { position: relative; display: flex; align-items: center; justify-content: center; height: 38px; background: var(--term-bar); border-bottom: 1px solid var(--term-rule); }
.as-term-lights { position: absolute; left: 14px; top: 50%; display: flex; gap: 8px; transform: translateY(-50%); }
.as-term-light { width: 12px; height: 12px; border-radius: 50%; }
.as-term-light--red { background: var(--term-red); }
.as-term-light--amber { background: var(--term-amber); }
.as-term-light--green { background: var(--term-green); }
.as-term-title { font: 500 var(--text-xs)/1 var(--font-body); color: var(--term-bar-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 60%; }

/* the screen */
.as-term-screen { padding: var(--space-lg) var(--space-lg) var(--space-xl); font: 400 clamp(0.8125rem, 0.4vw + 0.7rem, 0.9375rem)/1.7 var(--font-term); color: var(--term-ink); }
.as-term-line { margin: 0; max-width: none; white-space: pre-wrap; overflow-wrap: anywhere; }
.as-term-prompt { color: var(--term-prompt); font-weight: 700; }
.as-term-path { color: var(--term-path); }
.as-term-cursor { display: inline-block; width: 0.6em; height: 1.15em; vertical-align: -0.2em; background: var(--term-ink); }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-term-cursor { animation: as-blink 1.06s steps(1) infinite; }
}
@keyframes as-blink { 50% { opacity: 0; } }

.as-term-out { display: grid; margin: var(--space-sm) 0 var(--space-xs); }
.as-term-row { display: grid; grid-template-columns: 14ch minmax(0, 1fr); gap: 0 var(--space-md); min-height: 1.7em; transition: opacity 160ms linear; }
.as-term-row--hidden { opacity: 0; }
.as-term-row--gap { margin-top: 1.7em; }
.as-term-key { color: var(--term-key); }
.as-term-row dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
.as-term-row nav, .as-term-links { display: flex; flex-wrap: wrap; gap: 0 2ch; }
.as-term-ok { color: var(--term-green); }
.as-term-note { grid-column: 1 / -1; color: var(--term-muted); }
.as-term-link { color: var(--term-link); text-decoration: underline; text-decoration-color: var(--term-muted); text-underline-offset: 0.25em; }
.as-term-link:hover { color: var(--term-path); text-decoration-color: var(--term-path); }
.as-term-link:focus-visible { outline: 2px solid var(--term-path); outline-offset: 2px; border-radius: 2px; }
@media (max-width: 40rem) {
  .as-term-row { grid-template-columns: minmax(0, 1fr); }
  .as-term-key::before { content: "# "; color: var(--term-muted); }
}
</style>
