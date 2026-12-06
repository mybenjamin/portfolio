<script setup lang="ts">
/**
 * One object per job on the road, built in CSS 3D. Each reads --p from the
 * road panel around it (v-depth) and moves with the scroll; with motion
 * paused each one rests in a readable pose.
 *   ioco        a stack of paper whose top sheet lifts off as a web form
 *   kurtosys    a fund chart: bars rising off a plate
 *   luno        a Bitcoin coin, turning
 *   superbalist a shopping bag with a swinging tag
 */
import type { Brand } from '~/data/site'

defineProps<{ kind: Brand, year: number }>()

const bars = [0.45, 0.7, 0.55, 0.9, 1]
const discs = 10
</script>

<template>
  <div
    :class="`as-obj as-obj--${kind}`"
    aria-hidden="true"
  >
    <!-- IOCO: paper into a web form -->
    <div
      v-if="kind === 'ioco'"
      class="as-obj-iso"
    >
      <div
        v-for="i in 3"
        :key="i"
        class="as-slab as-paper"
        :style="{ '--i': i - 1 }"
      >
        <div class="as-face as-top" />
        <div class="as-face as-front" />
        <div class="as-face as-side" />
      </div>
      <div class="as-slab as-paper as-paper--form">
        <div class="as-face as-top">
          <span class="as-form-field" />
          <span class="as-form-field" />
          <span class="as-form-field as-form-field--short" />
          <span class="as-form-button" />
        </div>
        <div class="as-face as-front" />
        <div class="as-face as-side" />
      </div>
    </div>

    <!-- Kurtosys: a fund chart -->
    <div
      v-else-if="kind === 'kurtosys'"
      class="as-obj-iso"
    >
      <div class="as-slab as-plate">
        <div class="as-face as-top" />
        <div class="as-face as-front" />
        <div class="as-face as-side" />
      </div>
      <div
        v-for="(h, i) in bars"
        :key="i"
        class="as-slab as-bar"
        :style="{ '--i': i, '--h': h }"
      >
        <div class="as-face as-top" />
        <div class="as-face as-front" />
        <div class="as-face as-side" />
      </div>
    </div>

    <!-- Luno: a Bitcoin coin -->
    <div
      v-else-if="kind === 'luno'"
      class="as-coin"
    >
      <div class="as-coin-rig">
        <span
          v-for="i in discs"
          :key="i"
          class="as-coin-disc"
          :style="{ '--i': i - 1 }"
        />
        <span class="as-coin-face as-coin-face--front">₿</span>
        <span class="as-coin-face as-coin-face--back">₿</span>
      </div>
    </div>

    <!-- Superbalist: a shopping bag -->
    <div
      v-else
      class="as-obj-iso"
    >
      <div class="as-slab as-bag">
        <div class="as-face as-top">
          <span class="as-bag-handle" />
          <span class="as-bag-handle as-bag-handle--back" />
        </div>
        <div class="as-face as-front">
          <span class="as-bag-tag">{{ year }}</span>
        </div>
        <div class="as-face as-side" />
      </div>
    </div>
  </div>
</template>

<style>
.as-obj { position: relative; width: 100%; height: clamp(240px, 34vw, 380px); }
.as-obj-iso { position: absolute; left: 50%; top: 46%; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-45deg); }

/* ---- IOCO: paper ---- */
.as-paper { --w: clamp(120px, 15vw, 170px); --t: 4px; left: calc(var(--w) / -2); top: calc(var(--w) * -0.65); width: var(--w); height: calc(var(--w) * 1.3);
  --color-face-top: var(--color-sheet); --color-face-left: var(--color-paper-3); --color-face-right: var(--color-paper-2); --color-face-edge: var(--job-ioco-line);
  transform: translateZ(calc(var(--i) * 6px)); }
.as-paper--form { transform: translateZ(24px) rotateZ(-8deg); }
.as-paper--form .as-top { display: grid; align-content: start; gap: 12%; padding: 14% 12%; }
.as-form-field { display: block; height: 10%; min-height: 10px; border: var(--rule-heavy) solid var(--job-ioco-line); background: var(--color-sheet); }
.as-form-field--short { width: 60%; }
.as-form-button { display: block; width: 45%; height: 10%; min-height: 10px; background: var(--color-teal); }
@media (prefers-reduced-motion: no-preference) {
  /* the top sheet lifts off the pile as the panel scrolls up */
  html:not(.motion-paused) .as-paper--form { transform: translateZ(calc(24px + clamp(0, 0.6 - var(--p, 0), 1.2) * 80px)) rotateZ(calc(-8deg + var(--p, 0) * 24deg)); }
}

/* ---- Kurtosys: a chart ---- */
.as-plate { --w: clamp(150px, 19vw, 210px); --t: 14px; left: calc(var(--w) / -2); top: calc(var(--w) / -2); width: var(--w); height: var(--w);
  --color-face-top: var(--job-kurtosys-line); --color-face-left: var(--job-kurtosys-muted); --color-face-right: var(--job-kurtosys-ink); --color-face-edge: var(--job-kurtosys-bg); }
.as-bar { --w: clamp(150px, 19vw, 210px); --t: calc(var(--h) * var(--w) * 0.9 * var(--grow, 1)); --unit: calc(var(--w) / 6);
  left: calc(var(--w) / -2 + var(--unit) * 0.45 + var(--i) * var(--unit) * 1.05); top: calc(var(--unit) * -0.5); width: calc(var(--unit) * 0.7); height: var(--unit);
  --color-face-top: var(--job-kurtosys-ink); --color-face-left: var(--job-kurtosys-muted); --color-face-right: color-mix(in oklab, var(--job-kurtosys-muted) 60%, var(--job-kurtosys-bg)); --color-face-edge: var(--job-kurtosys-bg);
  transform: translateZ(var(--t)); }
@media (prefers-reduced-motion: no-preference) {
  /* the bars grow as the chart comes up to the middle of the screen */
  html:not(.motion-paused) .as-bar { --grow: clamp(0.15, 1.1 - var(--p, 0) * 1.4, 1); }
}

/* ---- Luno: the coin ---- */
.as-coin { position: absolute; inset: 0; perspective: 900px; display: grid; place-items: center; }
.as-coin-rig { position: relative; width: clamp(150px, 20vw, 230px); aspect-ratio: 1; transform-style: preserve-3d; transform: rotateY(-28deg) rotateX(8deg); }
.as-coin-disc { position: absolute; inset: 0; border-radius: 50%; background: var(--color-btc-dark); transform: translateZ(calc(var(--i) * -2.4px)); }
.as-coin-face { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 50%; background: var(--color-btc); color: var(--color-btc-ink);
  font: 700 clamp(4.5rem, 10vw, 7.5rem)/1 var(--font-display); box-shadow: inset 0 0 0 8px var(--color-btc-dark), inset 0 0 0 14px var(--color-btc); backface-visibility: hidden; }
.as-coin-face--front { transform: translateZ(1px); }
.as-coin-face--back { transform: translateZ(-23px) rotateY(180deg); }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-coin-rig { transform: rotateY(calc(-28deg + var(--p, 0) * -320deg)) rotateX(8deg); }
}

/* ---- Superbalist: the bag ---- */
.as-bag { --w: clamp(120px, 15vw, 170px); --t: calc(var(--w) * 1.05); left: calc(var(--w) / -2); top: calc(var(--w) * -0.3); width: var(--w); height: calc(var(--w) * 0.6);
  --color-face-top: var(--color-bag-shade); --color-face-left: var(--color-bag); --color-face-right: var(--color-bag-shade); --color-face-edge: var(--color-bag-edge);
  transform: translateZ(var(--t)); }
.as-bag .as-top { transform-style: preserve-3d; }
.as-bag-handle { position: absolute; left: 30%; width: 40%; height: 70%; top: 15%; border: 5px solid var(--color-bag-edge); border-bottom: 0; border-radius: 999px 999px 0 0;
  transform-origin: bottom; transform: translateY(-50%) rotateX(-90deg); }
.as-bag-handle { top: calc(30% - 70%); }
.as-bag-handle--back { top: calc(70% - 70%); }
.as-bag .as-front { display: grid; place-items: center; }
.as-bag-tag { padding: 4px 10px; background: var(--job-superbalist-bg); color: var(--job-superbalist-ink); font: 700 var(--text-sm)/1 var(--font-display); transform: scaleY(-1) rotate(-6deg); transform-origin: top; }
@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-bag-tag { transform: scaleY(-1) rotate(calc(-6deg + var(--p, 0) * 40deg)); transition: transform var(--dur-long) var(--ease-out); }
}
</style>
