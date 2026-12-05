<script setup lang="ts">
import { profile } from '~/data/site'

const year = new Date().getFullYear()
const columns = [
  { title: 'Explore', links: [{ label: 'Work', to: '/#work' }, { label: 'Experience', to: '/#experience' }, { label: 'About', to: '/about' }] },
  { title: 'Find me elsewhere', links: profile.socials.map(s => ({ label: s.label, to: s.to, external: true })) },
  { title: 'Get in touch', links: [{ label: profile.email, to: `mailto:${profile.email}`, external: true }, { label: 'Résumé (PDF)', to: profile.resume, external: true }] }
]
</script>

<template>
  <footer class="border-t border-default bg-muted/40">
    <UContainer class="max-w-6xl py-14">
      <div class="grid gap-10 md:grid-cols-4">
        <div>
          <div class="flex items-center gap-2">
            <AppLogo class="size-8" />
            <span class="font-display text-lg font-semibold text-highlighted">{{ profile.name }}</span>
          </div>
          <p class="mt-3 text-sm text-muted">
            {{ profile.role }} · {{ profile.location }}
          </p>
        </div>
        <div
          v-for="col in columns"
          :key="col.title"
        >
          <p class="eyebrow mb-3">
            {{ col.title }}
          </p>
          <ul class="space-y-2 text-sm">
            <li
              v-for="l in col.links"
              :key="l.to"
            >
              <ULink
                :to="l.to"
                :external="'external' in l"
                :target="'external' in l && l.to.startsWith('http') ? '_blank' : undefined"
                class="text-muted hover:text-highlighted"
              >
                {{ l.label }}
              </ULink>
            </li>
          </ul>
        </div>
      </div>
      <div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-default pt-6 text-sm text-dimmed">
        <p>© {{ year }} {{ profile.name }} · Built with Nuxt UI</p>
        <a
          href="#top"
          class="inline-flex items-center gap-1 hover:text-highlighted"
        >
          Back to top
          <UIcon name="i-lucide-arrow-up" />
        </a>
      </div>
    </UContainer>
  </footer>
</template>
