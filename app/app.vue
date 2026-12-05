<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, restore } = useMotion()
onMounted(restore)

useHead({
  htmlAttrs: { class: computed(() => (paused.value ? 'motion-paused' : '')) },
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  titleTemplate: t => (t ? `${t} · ${profile.name}` : `${profile.name} · ${profile.role}`)
})

const description = profile.intro
useSeoMeta({
  description,
  ogSiteName: profile.name,
  ogDescription: description,
  ogImage: `${profile.url}/og.png`,
  ogType: 'website',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <div id="top" />
    <a
      href="#main"
      class="sr-only z-50 rounded-md bg-primary px-3 py-2 text-inverted focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >Skip to content</a>
    <SiteHeader />
    <UMain id="main">
      <NuxtPage />
    </UMain>
    <SiteFooter />
  </UApp>
</template>
