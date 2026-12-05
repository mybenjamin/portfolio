<script setup lang="ts">
import { profile } from '~/data/site'

const year = new Date().getFullYear()
const columns = [
  { title: 'Explore', links: [{ label: 'Work', to: '/#work' }, { label: 'Experience', to: '/#experience' }, { label: 'About', to: '/about' }] },
  { title: 'Find me elsewhere', links: profile.socials.map(s => ({ label: `${s.label} ↗`, to: s.to, external: true })) },
  { title: 'Get in touch', links: [{ label: profile.email, to: `mailto:${profile.email}`, external: true }, { label: 'Résumé (PDF) ↗', to: profile.resume, external: true }] }
]
</script>

<template>
  <footer class="relative isolate overflow-hidden">
    <ValleyScene
      :sink="0.27"
      class="-z-10"
    >
      <div class="absolute right-[-18%] bottom-[2%] w-[min(90vw,620px)] sm:right-[4%]">
        <PlanetOrb
          kind="gas"
          :hue="34"
          :seed="61"
          ring
          :tilt="-8"
          class="block w-full"
        />
      </div>
    </ValleyScene>
    <div class="absolute inset-x-0 top-0 -z-10 h-80 bg-linear-to-b from-(--ui-bg) via-(--ui-bg)/70 to-transparent" />
    <div class="absolute inset-x-0 bottom-0 -z-10 h-36 bg-linear-to-t from-(--ui-bg) via-(--ui-bg)/85 to-transparent" />

    <div class="shell pt-28 pb-10 sm:pt-36">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <p class="eyebrow">
            {{ profile.name }}
          </p>
          <p class="mt-4 max-w-xs text-[clamp(1.6rem,2.2vw,2rem)] leading-[1.1] tracking-[-0.03em] text-cream">
            Frontend, full stack and the details in between.
          </p>
        </div>
        <div
          v-for="col in columns"
          :key="col.title"
        >
          <h2 class="eyebrow">
            {{ col.title }}
          </h2>
          <ul class="mt-4 space-y-1">
            <li
              v-for="l in col.links"
              :key="l.to"
            >
              <ULink
                :to="l.to"
                :external="'external' in l"
                :target="'external' in l && !l.to.startsWith('mailto') ? '_blank' : undefined"
                class="inline-block py-1.5 text-cream transition-colors hover:text-coral-hi"
              >
                {{ l.label }}
              </ULink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-[clamp(14rem,30vw,26rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 font-mono text-[11px] tracking-[0.08em] text-sage uppercase">
        <div class="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span class="flex items-center gap-3 text-cream">
            <AppLogo class="size-6" />
            <span class="tracking-[0.3em]">{{ profile.name }}</span>
          </span>
          <span>© {{ year }} {{ profile.name }}</span>
          <span>Built with Nuxt UI</span>
        </div>
        <a
          href="#top"
          class="transition-colors hover:text-cream"
        >Back to top ↑</a>
      </div>
      <p class="mt-6 max-w-4xl text-xs leading-relaxed text-sage">
        Art:
        <a
          href="https://opengameart.org/content/free-valley-background"
          target="_blank"
          rel="noopener"
          class="underline decoration-line underline-offset-2 hover:text-cream"
        >valley</a> by LudicArts ·
        <a
          href="https://opengameart.org/content/three-sky-backgrounds-day-sunsetsunrise-night"
          target="_blank"
          rel="noopener"
          class="underline decoration-line underline-offset-2 hover:text-cream"
        >night sky</a> by KokoroReflections (OpenGameArt) ·
        <a
          href="https://esawebb.org/images/weic2205a/"
          target="_blank"
          rel="noopener"
          class="underline decoration-line underline-offset-2 hover:text-cream"
        >Cosmic Cliffs</a> by NASA, ESA, CSA, STScI · all
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener"
          class="underline decoration-line underline-offset-2 hover:text-cream"
        >CC BY 4.0</a>, colour-graded.
      </p>
    </div>
  </footer>
</template>
