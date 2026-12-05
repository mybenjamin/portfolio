<script setup lang="ts">
import { profile } from '~/data/site'

const toast = useToast()
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    toast.add({ title: 'Email copied', description: profile.email, icon: 'i-lucide-check' })
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section
    id="contact"
    class="relative isolate scroll-mt-20 overflow-hidden border-t border-default"
  >
    <SkyScene
      :seed="41"
      :hue="330"
      :height="700"
      :planet="false"
      class="-z-10 opacity-70"
    />
    <UContainer class="max-w-6xl py-28 sm:py-36">
      <SectionHeading
        eyebrow="Contact"
        title="What are you working on?"
        :intro="`I’m ${profile.availability.toLowerCase()}, and happy to talk about contract work too. The quickest way to reach me is email.`"
      />
      <div class="mt-10 flex flex-wrap gap-3">
        <UButton
          :to="`mailto:${profile.email}`"
          icon="i-lucide-mail"
          size="xl"
          :label="profile.email"
        />
        <UButton
          icon="i-lucide-copy"
          size="xl"
          color="neutral"
          variant="outline"
          label="Copy email"
          @click="copyEmail"
        />
      </div>
      <div class="mt-6 flex flex-wrap gap-2">
        <UButton
          v-for="s in profile.socials"
          :key="s.to"
          :to="s.to"
          :icon="s.icon"
          :label="s.label"
          target="_blank"
          color="neutral"
          variant="ghost"
        />
        <UButton
          :to="profile.resume"
          icon="i-lucide-file-text"
          label="Résumé (PDF)"
          target="_blank"
          color="neutral"
          variant="ghost"
          external
        />
      </div>
    </UContainer>
  </section>
</template>
