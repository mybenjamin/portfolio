<script setup lang="ts">
import type { CaseStudy } from '~/data/site'

defineProps<{ study: CaseStudy, index: number }>()

const kinds = ['gas', 'ocean', 'rocky'] as const
// Each card frames a different part of the Cosmic Cliffs image
const framing = ['50% 78%', '12% 70%', '88% 72%']
</script>

<template>
  <article class="group relative grid gap-5 panel p-[18px] transition-[border-color,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-(--ui-border-accented) sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:gap-6">
    <div class="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-hairline bg-void">
      <img
        src="/art/cosmic-cliffs.webp"
        width="1600"
        height="1200"
        alt=""
        loading="lazy"
        decoding="async"
        class="art-cliffs absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        :style="{ objectPosition: framing[index % framing.length] }"
      >
      <div
        class="absolute top-[-14%] right-[-10%] w-[62%]"
        aria-hidden="true"
      >
        <PlanetOrb
          :kind="kinds[index % kinds.length]"
          :hue="study.hue"
          :seed="index * 5 + 3"
          :ring="index % 2 === 0"
          :tilt="-14"
          class="block w-full"
        />
      </div>
      <span
        v-if="study.status"
        class="absolute top-3 left-3 rounded-full bg-void/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-cream uppercase ring-1 ring-line backdrop-blur"
      >{{ study.status }}</span>
    </div>

    <div class="flex flex-col py-1">
      <p class="text-[13px] tracking-[0.01em] text-sage">
        {{ study.company }} · {{ study.category }}
      </p>
      <h3 class="mt-2 title-card text-balance">
        <NuxtLink
          :to="`/work/${study.slug}`"
          class="after:absolute after:inset-0 after:rounded-[16px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cream"
        >
          {{ study.title }}
        </NuxtLink>
      </h3>
      <p class="mt-3 text-[14.5px] leading-normal text-pretty">
        {{ study.summary }}
      </p>
      <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-sage">
        <li
          v-for="s in study.stats.slice(0, 2)"
          :key="s.label"
        >
          <span class="font-semibold text-paper">{{ s.value }}</span> {{ s.label }}
        </li>
      </ul>
      <p class="mt-auto pt-5 text-sm">
        <span class="link-line group-hover:decoration-coral">Explore case study</span>
      </p>
    </div>
  </article>
</template>
