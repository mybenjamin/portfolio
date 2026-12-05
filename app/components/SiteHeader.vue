<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, toggle } = useMotion()
const route = useRoute()

const links = [
  { label: 'Work', to: '/#work', description: 'Three case studies' },
  { label: 'Experience', to: '/#experience', description: 'How I got here' },
  { label: 'About', to: '/about', description: 'The longer version' }
]
</script>

<template>
  <UHeader
    :ui="{ root: 'bg-default/70 backdrop-blur border-b border-default/60', container: 'max-w-6xl' }"
    mode="slideover"
  >
    <template #title>
      <span class="flex items-center gap-2">
        <AppLogo class="size-7 shrink-0" />
        <span class="font-display text-lg font-semibold text-highlighted">{{ profile.name }}</span>
      </span>
    </template>

    <UNavigationMenu
      :items="links.map(l => ({ label: l.label, to: l.to, active: route.path === l.to }))"
      variant="link"
    />

    <template #right>
      <UTooltip :text="paused ? 'Play motion' : 'Pause motion'">
        <UButton
          :icon="paused ? 'i-lucide-play' : 'i-lucide-pause'"
          :aria-label="paused ? 'Play motion' : 'Pause motion'"
          :aria-pressed="paused"
          color="neutral"
          variant="ghost"
          @click="toggle"
        />
      </UTooltip>
      <UButton
        to="/#contact"
        label="Get in touch"
        color="primary"
        variant="outline"
        class="hidden sm:inline-flex"
      />
    </template>

    <template #body>
      <nav class="flex flex-col gap-1">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="rounded-lg p-3 hover:bg-elevated"
        >
          <span class="block font-display text-xl text-highlighted">{{ l.label }}</span>
          <span class="text-sm text-muted">{{ l.description }}</span>
        </NuxtLink>
      </nav>
      <UButton
        to="/#contact"
        label="Get in touch"
        block
        class="mt-6"
      />
      <div class="mt-6 flex gap-2">
        <UButton
          v-for="s in profile.socials"
          :key="s.to"
          :to="s.to"
          :icon="s.icon"
          :aria-label="s.label"
          target="_blank"
          color="neutral"
          variant="ghost"
        />
      </div>
    </template>
  </UHeader>
</template>
