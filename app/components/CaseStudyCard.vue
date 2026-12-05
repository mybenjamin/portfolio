<script setup lang="ts">
import type { CaseStudy } from '~/data/site'

defineProps<{ study: CaseStudy, index: number }>()
</script>

<template>
  <article class="group relative overflow-hidden rounded-2xl border border-default bg-elevated/60 transition hover:-translate-y-1 hover:border-primary/50">
    <div class="relative h-44 overflow-hidden">
      <SkyScene
        :seed="index * 11 + 5"
        :hue="study.hue"
        :height="500"
        :parallax="false"
        :planet="index % 2 === 0"
      />
      <UBadge
        v-if="study.status"
        :label="study.status"
        color="primary"
        variant="subtle"
        class="absolute top-4 left-4"
      />
    </div>
    <div class="p-6">
      <p class="eyebrow">
        {{ study.company }} · {{ study.category }}
      </p>
      <h3 class="mt-3 font-display text-2xl font-semibold text-balance text-highlighted">
        <NuxtLink
          :to="`/work/${study.slug}`"
          class="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {{ study.title }}
        </NuxtLink>
      </h3>
      <p class="mt-3 text-muted">
        {{ study.summary }}
      </p>
      <ul class="mt-5 space-y-3 border-t border-default pt-5 text-sm">
        <li
          v-for="s in study.stats"
          :key="s.label"
        >
          <span class="block font-semibold text-primary">{{ s.value }}</span>
          <span class="text-muted">{{ s.label }}</span>
        </li>
      </ul>
      <p class="mt-6 inline-flex items-center gap-1 text-sm font-medium text-highlighted">
        Explore case study
        <UIcon
          name="i-lucide-arrow-right"
          class="transition group-hover:translate-x-1"
        />
      </p>
    </div>
  </article>
</template>
