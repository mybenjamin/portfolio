<script setup lang="ts">
import { certifications, chapters, lookingFor, profile, skills } from '~/data/site'

useSeoMeta({
  title: 'About',
  ogTitle: `About · ${profile.name}`,
  description: `How ${profile.name} got here: eight years of frontend and full stack work in Cape Town.`
})
</script>

<template>
  <div>
    <header class="relative isolate overflow-hidden">
      <SkyScene
        :seed="23"
        :hue="190"
        :height="700"
        class="-z-10"
      />
      <UContainer class="max-w-4xl pt-24 pb-44">
        <SectionHeading
          as="h1"
          eyebrow="About"
          title="How I got here"
          :intro="`I’m ${profile.name}, a ${profile.role.toLowerCase()} in ${profile.location}. I started in consulting, building Vue front-ends and admin tools for clients, and moved into product teams where I could own what I build.`"
        />
      </UContainer>
    </header>

    <UContainer class="max-w-4xl py-16">
      <p class="eyebrow">
        The longer version
      </p>
      <ol class="mt-8 space-y-20">
        <li
          v-for="(c, i) in chapters"
          :key="c.company"
        >
          <div class="relative h-40 overflow-hidden rounded-2xl border border-default">
            <SkyScene
              :seed="i * 13 + 3"
              :hue="c.hue"
              :height="420"
              :parallax="false"
              :planet="i % 2 === 1"
            />
          </div>
          <p class="mt-6 text-sm font-semibold tracking-wide">
            <span :style="{ color: `hsl(${c.hue} 70% 72%)` }">{{ c.label }}</span>
            <span class="text-muted"> · {{ c.company }} · {{ c.role }} · {{ c.period }}</span>
          </p>
          <h2 class="mt-2 font-display text-3xl font-semibold text-highlighted">
            {{ c.title }}
          </h2>
          <div class="mt-4 space-y-3 text-lg text-muted">
            <p
              v-for="b in c.body"
              :key="b"
            >
              {{ b }}
            </p>
          </div>
          <p class="mt-4 text-sm">
            <span class="font-semibold text-primary">+ Picked up:</span>
            <span class="text-muted"> {{ c.pickedUp }}</span>
          </p>
        </li>
      </ol>

      <section class="mt-24 grid gap-12 md:grid-cols-2">
        <div>
          <h2 class="font-display text-2xl font-semibold text-highlighted">
            What I’m looking for
          </h2>
          <ul class="mt-4 space-y-3 text-muted">
            <li
              v-for="l in lookingFor"
              :key="l"
              class="flex gap-3"
            >
              <UIcon
                name="i-lucide-sparkle"
                class="mt-1 shrink-0 text-primary"
              />
              {{ l }}
            </li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-2xl font-semibold text-highlighted">
            Certification
          </h2>
          <ul class="mt-4 space-y-2 text-muted">
            <li
              v-for="c in certifications"
              :key="c"
              class="flex gap-3"
            >
              <UIcon
                name="i-lucide-badge-check"
                class="mt-1 shrink-0 text-primary"
              />
              {{ c }}
            </li>
          </ul>
          <h2 class="mt-10 font-display text-2xl font-semibold text-highlighted">
            Day to day
          </h2>
          <p class="mt-4 text-muted">
            {{ skills[0]!.items.slice(0, 4).join(', ') }} and {{ skills[1]!.items[0] }} — plus {{ skills[2]!.items.slice(0, 2).join(' and ') }} when a feature needs it.
          </p>
        </div>
      </section>

      <div class="mt-16 flex flex-wrap gap-3">
        <UButton
          :to="profile.resume"
          external
          target="_blank"
          icon="i-lucide-file-text"
          label="Download résumé (PDF)"
          size="lg"
        />
        <UButton
          to="/#work"
          label="See my work"
          color="neutral"
          variant="outline"
          size="lg"
        />
      </div>
    </UContainer>

    <ContactSection />
  </div>
</template>
