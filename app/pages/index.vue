<script setup lang="ts">
import { caseStudies, chapters, profile, skills, whatIDo } from '~/data/site'

useSeoMeta({ ogTitle: `${profile.name} · ${profile.role}` })

const timeline = [...chapters].reverse()
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      id="hero"
      class="relative isolate flex min-h-svh items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <ValleyScene
        eager
        :sink="0.2"
        class="-z-10"
      >
        <div class="absolute top-[-8%] right-[-62%] w-[min(120vw,1150px)] opacity-80 sm:right-[-16%] sm:opacity-100 lg:right-[-8%]">
          <PlanetOrb
            kind="gas"
            :hue="32"
            :seed="7"
            ring
            :tilt="-9"
            class="block w-full"
          />
        </div>
      </ValleyScene>
      <div class="absolute inset-y-0 left-0 -z-10 w-2/3 bg-linear-to-r from-void/70 to-transparent" />

      <div class="shell pt-32 pb-44">
        <div class="max-w-[12.5em] text-[clamp(2.5rem,4.4vw,5.25rem)]">
          <h1
            id="hero-title"
            class="display-1"
          >
            {{ profile.headline }}
          </h1>
        </div>
        <p class="mt-6 max-w-[540px] text-pretty">
          {{ profile.intro }}
        </p>
        <div class="mt-9 flex flex-wrap gap-3">
          <UButton
            to="#work"
            size="xl"
            label="Explore my work"
            class="h-12 px-6 text-base"
          />
          <UButton
            to="#contact"
            size="xl"
            color="neutral"
            variant="outline"
            label="Get in touch"
            class="h-12 px-6 text-base"
          />
        </div>
      </div>
    </section>

    <!-- What I do -->
    <section
      id="about"
      class="relative isolate -mt-24 overflow-hidden"
      aria-labelledby="what-title"
    >
      <SkyScene
        sky
        :seed="19"
        :hue="30"
        :height="1100"
        :horizon="0.8"
        :planets="[
          { x: 0.5, y: 0.9, r: 380, kind: 'gas', ring: true, tilt: -3 },
          { x: 0.14, y: 0.28, r: 52, kind: 'ocean', hue: 205 },
          { x: 0.83, y: 0.45, r: 24, kind: 'rocky', hue: 12 }
        ]"
        class="-z-10"
      />
      <div class="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-(--ui-bg) to-transparent" />

      <div class="shell flex min-h-[110svh] flex-col items-center pt-36 pb-[44svh] text-center">
        <h2
          id="what-title"
          v-reveal
          class="display-2"
        >
          {{ whatIDo.title }}
        </h2>
        <div class="mt-6 max-w-[600px] space-y-4">
          <p
            v-for="(p, i) in whatIDo.paragraphs"
            :key="p"
            v-reveal="0.05 * (i + 1)"
            class="text-pretty"
          >
            {{ p }}
          </p>
        </div>
        <ul class="mt-12 grid max-w-4xl gap-8 text-left sm:grid-cols-3 sm:gap-6">
          <li
            v-for="(p, i) in whatIDo.pillars"
            :key="p.title"
            v-reveal="0.08 * i"
            class="border-t border-line pt-5"
          >
            <p class="flex items-center gap-2 text-cream">
              <UIcon
                :name="p.icon"
                class="size-4 text-coral"
              />
              {{ p.title }}
            </p>
            <p class="mt-2 text-[14.5px] leading-normal text-sage">
              {{ p.text }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Work -->
    <section
      id="work"
      class="relative isolate"
      aria-labelledby="work-title"
    >
      <SkyScene
        :seed="3"
        :height="1600"
        :ridges="false"
        :milky-way="false"
        :stars="140"
        :haze="false"
        :fade="false"
        class="-z-10"
      />
      <div
        class="absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block"
        aria-hidden="true"
      >
        <div class="sticky top-0 h-svh">
          <SkyScene
            :seed="13"
            :hue="32"
            :height="1000"
            :ridges="false"
            :stars="0"
            :milky-way="false"
            cliff
            :fade="false"
          />
        </div>
      </div>

      <div class="shell py-28 sm:py-36">
        <div class="max-w-[640px]">
          <SectionHeading
            id="work-title"
            title="Selected work"
            intro="Three chapters of my career, told as case studies: what the product was, what I owned, and what I shipped."
          />
          <div class="mt-14 space-y-10 lg:space-y-40">
            <div
              v-for="(s, i) in caseStudies"
              :key="s.slug"
              v-reveal
            >
              <CaseStudyCard
                :study="s"
                :index="i"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section
      id="experience"
      class="relative isolate overflow-hidden"
      aria-labelledby="exp-title"
    >
      <div class="absolute inset-x-0 top-0 -z-10 h-[max(118svh,820px)]">
        <SkyScene
          sky
          :seed="29"
          :hue="30"
          :height="1000"
          :horizon="0.84"
          :planets="[{ x: 0.66, y: 0.58, r: 160, kind: 'gas', ring: true, tilt: -6 }]"
          arches
          shafts
        />
      </div>
      <div class="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-(--ui-bg) to-transparent" />
      <div class="absolute inset-y-0 left-0 -z-10 w-1/2 bg-linear-to-r from-void/70 to-transparent" />

      <div class="shell pt-32 pb-24 sm:pt-40">
        <div class="max-w-md">
          <p
            v-reveal
            class="eyebrow"
          >
            How I got here
          </p>
          <h2
            id="exp-title"
            v-reveal
            class="mt-4 display-3"
          >
            Eight years, four teams, one through-line
          </h2>
          <p
            v-reveal="0.05"
            class="mt-5 text-pretty"
          >
            I started in consulting, building Vue front-ends and admin tools for clients, then moved into product teams where I could own what I ship.
          </p>
          <p
            v-reveal="0.1"
            class="mt-4 text-pretty"
          >
            The common thread: interfaces that have to work for a lot of people, the first time.
          </p>
          <NuxtLink
            v-reveal="0.15"
            to="/about"
            class="mt-6 inline-block text-sm link-line"
          >
            Read the longer version →
          </NuxtLink>
        </div>

        <ol class="mt-[clamp(12rem,calc(118svh_-_40rem),30rem)] grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <li
            v-for="(c, i) in timeline"
            :key="c.company"
            v-reveal="0.06 * i"
          >
            <p class="flex items-center gap-2 text-[15px] text-cream">
              <span class="size-1.5 rounded-full bg-coral" />
              {{ c.label === 'Now' ? 'Now' : c.label }} · {{ c.company }}
            </p>
            <p class="mt-2 font-mono text-[11px] tracking-[0.06em] text-sage uppercase">
              {{ c.period }} · {{ c.role }}
            </p>
            <p class="mt-3 text-[14.5px] leading-normal text-sage">
              {{ c.title }}. {{ c.pickedUp }}.
            </p>
          </li>
        </ol>

        <div
          v-reveal
          class="mt-20 border-t border-line pt-8"
        >
          <p class="eyebrow">
            Toolkit
          </p>
          <dl class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div
              v-for="g in skills"
              :key="g.group"
            >
              <dt class="text-[15px] text-cream">
                {{ g.group }}
              </dt>
              <dd class="mt-2 text-[14px] leading-relaxed text-sage">
                {{ g.items.join(' · ') }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
