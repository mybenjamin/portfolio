<script setup lang="ts">
/**
 * The narrator. Every element marked data-narrate="<id>" has a clip
 * (app/data/narration.ts, public/narration/<id>.m4a). The first time one
 * reaches the middle of the screen its clip plays, with captions in a bar at
 * the foot of the screen. A clip is never cut off: if the visitor scrolls on
 * while it plays, whichever section is in view when it ends plays next, so
 * the voice never lags behind on a section the visitor has already left.
 *
 * Browsers only allow sound after the visitor has clicked, tapped or typed,
 * so if the first play is refused the bar offers a play button, and the
 * first interaction anywhere on the page starts it too.
 *
 * Progress (the clip playing, how far in, and the clips already heard) is
 * kept in sessionStorage, so a refresh picks the voice up where it left off
 * instead of starting the story again.
 */
import { narration } from '~/data/narration'

const { muted, blocked, speaking, kick, setMuted, restore } = useNarration()
const route = useRoute()

const clips = new Map(narration.map(c => [c.id, c]))
const played = new Set<string>()
const line = ref('')
const current = ref<string>()
let audio: HTMLAudioElement | undefined
let io: IntersectionObserver | undefined
/* the section at the middle of the screen now */
let inView: string | undefined
/* where in the current clip to start (a resumed clip after a refresh) */
let resumeAt = 0
const KEY = 'narration-progress'

function save() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({
      id: speaking.value ? current.value : null,
      t: audio?.currentTime ?? 0,
      played: [...played]
    }))
  } catch { /* storage blocked: the story simply starts over */ }
}

function load(): { id: string | null, t: number, played: string[] } | undefined {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? 'null') ?? undefined
  } catch {
    return undefined
  }
}

function captionAt(t: number, d: number) {
  const c = current.value ? clips.get(current.value) : undefined
  if (!c || !d) return ''
  const total = c.lines.reduce((n, l) => n + l.length, 0)
  let at = (t / d) * total
  for (const l of c.lines) {
    if (at < l.length) return l
    at -= l.length
  }
  return c.lines.at(-1) ?? ''
}

function play(id: string, at = 0) {
  if (!audio || muted.value || !clips.has(id)) return
  if (speaking.value) return
  current.value = id
  resumeAt = at
  /* a media fragment starts the clip part-way in, before it has even loaded */
  audio.src = `/narration/${id}.m4a${at > 0 ? `#t=${at.toFixed(2)}` : ''}`
  audio.play().then(() => {
    played.add(id)
    blocked.value = false
    resumeAt = 0
    save()
  }).catch(() => {
    blocked.value = true
  })
}

function stop() {
  if (!audio) return
  audio.pause()
  speaking.value = false
  line.value = ''
}

/* the first click, tap or key press anywhere unlocks a refused clip */
function unlock() {
  if (blocked.value && !muted.value && current.value) play(current.value, resumeAt)
}

function observe() {
  io?.disconnect()
  inView = undefined
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const id = (e.target as HTMLElement).dataset.narrate!
      inView = id
      /* a clip waiting to resume after a refresh keeps its place until the visitor lets it play */
      if (!played.has(id) && !(blocked.value && resumeAt > 0)) play(id)
    }
  }, { rootMargin: '-45% 0px -45% 0px' })
  document.querySelectorAll<HTMLElement>('[data-narrate]').forEach(el => io!.observe(el))
}

onMounted(() => {
  restore()
  audio = new Audio()
  audio.preload = 'auto'
  audio.addEventListener('play', () => {
    speaking.value = true
  })
  audio.addEventListener('timeupdate', () => {
    line.value = captionAt(audio!.currentTime, audio!.duration)
    save()
  })
  audio.addEventListener('ended', () => {
    speaking.value = false
    line.value = ''
    save()
    if (inView && !played.has(inView)) play(inView)
  })
  for (const type of ['pointerdown', 'keydown', 'touchend']) window.addEventListener(type, unlock, { passive: true })
  /* after a refresh: skip what was heard, and pick the clip that was playing back up a moment early */
  const saved = load()
  if (saved) {
    saved.played.forEach(id => played.add(id))
    if (saved.id && clips.has(saved.id)) play(saved.id, Math.max(0, saved.t - 0.6))
  }
  observe()
})

onBeforeUnmount(() => {
  stop()
  io?.disconnect()
  for (const type of ['pointerdown', 'keydown', 'touchend']) window.removeEventListener(type, unlock)
})

/* a new page has its own sections */
watch(() => route.path, async () => {
  stop()
  blocked.value = false
  await nextTick()
  observe()
})

/* the sound button: muting stops the voice, unmuting replays the section in view */
watch(kick, () => {
  if (muted.value) {
    stop()
    blocked.value = false
  } else {
    const id = inView ?? current.value
    if (id) {
      played.delete(id)
      play(id)
    }
  }
})

const show = computed(() => !muted.value && (blocked.value || (speaking.value && !!line.value)))
</script>

<template>
  <Transition name="as-narrator">
    <div
      v-if="show"
      class="as-narrator"
      role="region"
      aria-label="Narration"
    >
      <template v-if="blocked">
        <p class="as-narrator-text">
          Hear the story as you scroll
        </p>
        <button
          type="button"
          class="bp-btn bp-btn--small bp-btn--primary as-narrator-btn"
          @click="current && play(current, resumeAt)"
        >
          <UIcon
            name="i-lucide-play"
            aria-hidden="true"
          />
          Play
        </button>
        <button
          type="button"
          class="as-narrator-quiet"
          @click="setMuted(true)"
        >
          No thanks
        </button>
      </template>
      <template v-else>
        <span
          class="as-narrator-wave"
          aria-hidden="true"
        ><i /><i /><i /></span>
        <p
          class="as-narrator-text"
          aria-hidden="true"
        >
          {{ line }}
        </p>
        <button
          type="button"
          class="as-narrator-quiet"
          aria-label="Mute the narrator"
          @click="setMuted(true)"
        >
          <UIcon
            name="i-lucide-volume-x"
            aria-hidden="true"
          />
        </button>
      </template>
    </div>
  </Transition>
</template>

<style>
.as-narrator { position: fixed; left: 50%; bottom: var(--space-lg); z-index: var(--z-raised); display: flex; align-items: center; gap: var(--space-md);
  width: min(calc(100% - 2 * var(--gutter)), 44rem); padding: var(--space-sm) var(--space-sm) var(--space-sm) var(--space-md); transform: translateX(-50%);
  background: var(--color-petrol); color: var(--color-petrol-ink); border: var(--rule-heavy) solid var(--color-face-edge); box-shadow: 6px 6px 0 var(--color-teal); }
.as-narrator-text { flex: 1; min-width: 0; font: 500 var(--text-md)/1.4 var(--font-body); }
.as-narrator-btn { gap: var(--space-2xs); }
.as-narrator-quiet { display: inline-flex; align-items: center; gap: var(--space-2xs); min-height: 40px; min-width: 40px; justify-content: center; padding: 0 var(--space-sm);
  background: none; border: 0; color: var(--color-petrol-muted); font: 500 var(--text-sm)/1 var(--font-body); cursor: pointer; }
.as-narrator-quiet:hover { color: var(--color-petrol-ink); }
.as-narrator-quiet:focus-visible, .as-narrator-btn:focus-visible { outline: 2px solid var(--color-petrol-ink); outline-offset: 2px; }
.as-narrator-quiet .iconify { width: 20px; height: 20px; }
/* three bars that bounce while the voice speaks */
.as-narrator-wave { display: inline-flex; align-items: flex-end; gap: 3px; height: 18px; flex: none; }
.as-narrator-wave i { width: 4px; height: 100%; background: var(--color-teal); transform-origin: bottom; animation: as-wave 0.9s var(--ease-in-out) infinite alternate; }
.as-narrator-wave i:nth-child(2) { animation-delay: -0.3s; }
.as-narrator-wave i:nth-child(3) { animation-delay: -0.6s; }
@keyframes as-wave { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }
.motion-paused .as-narrator-wave i { animation: none; transform: scaleY(0.6); }
.as-narrator-enter-active, .as-narrator-leave-active { transition: opacity var(--dur-short) var(--ease-out), transform var(--dur-short) var(--ease-out); }
.as-narrator-enter-from, .as-narrator-leave-to { opacity: 0; transform: translate(-50%, 12px); }
@media (max-width: 40rem) { .as-narrator { bottom: var(--space-sm); gap: var(--space-sm); } .as-narrator-text { font-size: var(--text-sm); } }
</style>
