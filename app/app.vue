<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, restore } = useMotion()
const theme = useTheme()
onMounted(() => {
  restore()
  theme.restore()
})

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
    <SheetGrid />
    <a
      href="#main"
      class="bp-skip"
    >Skip to content</a>
    <SiteHeader />
    <UMain id="main">
      <NuxtPage />
    </UMain>
    <SiteFooter />
    <SiteNarrator />
  </UApp>
</template>
