<script setup lang="ts">
/**
 * An isometric stack of slabs drawn in CSS 3D, bottom layer first, each with
 * a callout to its right. mode "open": the stack sits nearly closed and opens
 * as it scrolls up the page. mode "assemble": it hangs apart while it is low
 * in the viewport and closes into one block as it reaches the middle.
 * Callouts sit outside the 3D so they stay readable; they follow each slab
 * with the same calc, which is why the stack takes no pointer tilt.
 * With motion paused the stack rests half open.
 */
import type { Brand } from '~/data/site'

defineProps<{
  layers: { title: string, detail: string, brand?: Brand, color?: string }[]
  mode: 'open' | 'assemble'
  label: string
}>()
</script>

<template>
  <figure class="as-stack-fig">
    <div
      v-depth
      :class="`as-stack as-stack--${mode}`"
      :style="{ '--n': layers.length }"
      role="img"
      :aria-label="label"
    >
      <div class="as-stack-rig">
        <div
          v-for="(l, i) in layers"
          :key="l.title"
          :class="['as-slab', 'as-stack-slab', l.brand && `as-branded brand-${l.brand}`, l.color && 'as-tinted']"
          :style="{ '--i': i, '--c': l.color }"
        >
          <div class="as-face as-top" />
          <div class="as-face as-front" />
          <div class="as-face as-side" />
        </div>
      </div>
      <div
        v-for="(l, i) in layers"
        :key="`${l.title}-callout`"
        class="as-callout"
        :style="{ '--i': i }"
        aria-hidden="true"
      >
        <span class="as-callout-title">{{ l.title }}</span>
        <span class="as-callout-detail">{{ l.detail }}</span>
      </div>
    </div>
    <figcaption class="as-stack-key">
      <dl>
        <div
          v-for="l in [...layers].reverse()"
          :key="`${l.title}-key`"
        >
          <dt>{{ l.title }}</dt>
          <dd>{{ l.detail }}</dd>
        </div>
      </dl>
    </figcaption>
  </figure>
</template>

<style>
.as-stack-fig { margin: 0; }
.as-stack {
  --w: clamp(130px, 17vw, 230px); --t: 22px; --open: 0.42; --sin: 0.848;
  --gap: calc(var(--w) * var(--open));
  /* sized for the resting stack; when it opens further it grows upward, over its own margin */
  position: relative; height: calc(var(--w) * 0.95 + (var(--n) - 1) * var(--w) * 0.42 * var(--sin) + var(--t) + var(--space-xl));
  touch-action: pan-y;
}
.as-stack-rig { position: absolute; left: 34%; bottom: calc(var(--w) * 0.45); width: 0; height: 0; transform-style: preserve-3d;
  transform: rotateX(58deg) rotateZ(-45deg); }
.as-stack-slab { left: calc(var(--w) / -2); top: calc(var(--w) / -2); width: var(--w); height: var(--w); transform: translateZ(calc(var(--i) * var(--gap))); }
.as-branded { --color-face-top: var(--color-brand-line); --color-face-left: color-mix(in oklab, var(--color-brand-line) 70%, var(--color-face-edge)); --color-face-right: color-mix(in oklab, var(--color-brand-line) 45%, var(--color-face-edge)); }

/* callouts: right of the slab's right-hand corner, lifted with it */
.as-callout { position: absolute; left: calc(34% + var(--w) * 0.707 + var(--space-lg)); right: 0;
  bottom: calc(var(--w) * 0.45 + var(--i) * var(--gap) * var(--sin) - 0.6em);
  display: grid; gap: 2px; padding-left: var(--space-md); border-left: var(--rule-heavy) solid var(--color-teal); }
.as-callout::before { content: ""; position: absolute; left: calc(var(--space-lg) * -1); top: 0.9em; width: var(--space-lg); height: var(--rule-hair); background: var(--color-rule); }
.as-callout-title { font: 700 var(--text-md)/1.2 var(--font-display); color: var(--color-ink); }
.as-callout-detail { font-size: var(--text-sm); line-height: 1.35; color: var(--color-ink-2); }
.as-petrol .as-callout-title { color: var(--color-petrol-ink); }
.as-petrol .as-callout-detail { color: var(--color-petrol-muted); }
.as-petrol .as-callout::before { background: var(--color-petrol-muted); }

@media (prefers-reduced-motion: no-preference) {
  html:not(.motion-paused) .as-stack--open { --open: calc(0.36 + max(var(--p, 0), 0) * 0.9); }
  html:not(.motion-paused) .as-stack--assemble { --open: calc(0.3 + max(var(--p, 0) * -1, 0) * 1.1); }
  html:not(.motion-paused) .as-stack--open .as-stack-slab { animation: as-drop 1100ms var(--ease-out) both; animation-delay: calc(var(--i) * 140ms + 120ms); }
  html:not(.motion-paused) .as-stack--open .as-callout { animation: as-fade 700ms var(--ease-out) both; animation-delay: calc(var(--i) * 140ms + 600ms); }
}
@keyframes as-drop { from { translate: 0 0 calc(var(--w) * 1.6); } }
@keyframes as-fade { from { opacity: 0; } }
@media (max-width: 30rem) {
  .as-stack-rig { left: 30%; }
  .as-callout { left: calc(30% + var(--w) * 0.707 + var(--space-sm)); padding-left: var(--space-xs); }
  .as-callout-detail { display: none; }
}
/* on phones the callouts keep only their names; the details sit in a key below */
.as-stack-key { display: none; }
@media (max-width: 30rem) {
  .as-stack-key { display: block; margin-top: var(--space-md); }
  .as-stack-key dl { display: grid; margin: 0; border-top: var(--rule-hair) solid var(--color-rule); }
  .as-stack-key div { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr); gap: var(--space-sm); padding-block: var(--space-xs); border-bottom: var(--rule-hair) solid var(--color-rule-2); font-size: var(--text-sm); }
  .as-stack-key dt { font-weight: 600; color: var(--color-ink); }
  .as-stack-key dd { margin: 0; color: var(--color-ink-2); }
  .as-petrol .as-stack-key dl { border-top-color: var(--color-petrol-muted); }
  .as-petrol .as-stack-key div { border-bottom-color: color-mix(in oklab, var(--color-petrol-muted) 35%, transparent); }
  .as-petrol .as-stack-key dt { color: var(--color-petrol-ink); }
  .as-petrol .as-stack-key dd { color: var(--color-petrol-muted); }
}
</style>
