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
    class="relative isolate overflow-hidden"
    aria-labelledby="contact-title"
  >
    <SkyScene
      :seed="41"
      :hue="30"
      :height="1100"
      :ridges="false"
      :milky-way="false"
      :stars="120"
      class="-z-10"
    />
    <div
      class="pointer-events-none absolute top-1/2 right-[-22vw] -z-10 w-[min(80vw,1000px)] -translate-y-1/2 opacity-90 sm:right-[-12vw] lg:right-[-6vw]"
      aria-hidden="true"
    >
      <PlanetOrb
        kind="rocky"
        :hue="210"
        :seed="5"
        :glow="0.12"
        class="drift block w-full"
      />
    </div>

    <div class="shell py-28 sm:py-40">
      <div class="max-w-xl">
        <p
          v-reveal
          class="eyebrow"
        >
          Contact
        </p>
        <h2
          id="contact-title"
          v-reveal
          class="mt-4 display-2"
        >
          What are you working on?
        </h2>
        <p
          v-reveal="0.05"
          class="mt-5 max-w-md text-pretty"
        >
          I’m {{ profile.availability.toLowerCase() }}, and happy to talk about contract work too. The quickest way to reach me is email.
        </p>

        <div
          v-reveal="0.1"
          class="mt-10 panel p-6 sm:p-7"
        >
          <p class="eyebrow flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-coral" />
            Email me directly
          </p>
          <a
            :href="`mailto:${profile.email}`"
            class="mt-4 block text-[clamp(1.25rem,2vw,1.6rem)] tracking-[-0.02em] break-all link-line"
          >{{ profile.email }}</a>
          <div class="mt-7 flex flex-wrap gap-3">
            <UButton
              :to="`mailto:${profile.email}`"
              label="Send an email"
              trailing-icon="i-lucide-arrow-up-right"
              size="xl"
              class="h-12 px-6"
            />
            <UButton
              label="Copy email"
              icon="i-lucide-copy"
              size="xl"
              color="neutral"
              variant="outline"
              class="h-12 px-6"
              @click="copyEmail"
            />
          </div>
        </div>

        <div
          v-reveal="0.15"
          class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <span class="eyebrow">Or find me on</span>
          <a
            v-for="s in profile.socials"
            :key="s.to"
            :href="s.to"
            target="_blank"
            rel="noopener"
            class="text-[15px] link-line"
          >{{ s.label }} ↗</a>
          <a
            :href="profile.resume"
            target="_blank"
            class="text-[15px] link-line"
          >Résumé (PDF) ↗</a>
        </div>
      </div>
    </div>
  </section>
</template>
