<script setup lang="ts">
import { caseStudies, chapters, profile, skills, whatIDo } from '~/data/site'

useSeoMeta({ ogTitle: `${profile.name} · ${profile.role}` })
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <SkyScene
        :seed="7"
        :hue="28"
        class="-z-10"
      />
      <UContainer class="max-w-6xl pt-24 pb-48">
        <p class="eyebrow">
          {{ profile.role }} · {{ profile.focus }} · {{ profile.location }}
        </p>
        <h1 class="mt-5 max-w-4xl font-display text-5xl leading-[1.05] font-semibold text-balance text-highlighted sm:text-7xl">
          {{ profile.headline }}
        </h1>
        <span class="rule mt-8 w-24" />
        <p class="mt-8 max-w-2xl text-lg text-pretty text-default sm:text-xl">
          {{ profile.intro }}
        </p>
        <div class="mt-10 flex flex-wrap gap-3">
          <UButton
            to="#work"
            size="xl"
            label="Explore my work"
            trailing-icon="i-lucide-arrow-down"
          />
          <UButton
            to="#contact"
            size="xl"
            color="neutral"
            variant="outline"
            label="Get in touch"
          />
        </div>
      </UContainer>
    </section>

    <!-- What I do -->
    <section class="py-24 sm:py-32">
      <UContainer class="max-w-6xl">
        <div class="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="What I do"
              :title="whatIDo.title"
            />
            <div class="mt-6 space-y-4 text-lg text-muted">
              <p
                v-for="p in whatIDo.paragraphs"
                :key="p"
              >
                {{ p }}
              </p>
            </div>
          </div>
          <ul class="grid content-start gap-4">
            <li
              v-for="p in whatIDo.pillars"
              :key="p.title"
              class="flex gap-4 rounded-2xl border border-default bg-elevated/50 p-5"
            >
              <UIcon
                :name="p.icon"
                class="mt-1 size-6 shrink-0 text-primary"
              />
              <div>
                <p class="font-display text-lg font-semibold text-highlighted">
                  {{ p.title }}
                </p>
                <p class="mt-1 text-muted">
                  {{ p.text }}
                </p>
              </div>
            </li>
          </ul>
        </div>
        <WorldTiles
          class="mt-20"
          :seed="12"
        />
      </UContainer>
    </section>

    <!-- Work -->
    <section
      id="work"
      class="scroll-mt-20 py-24 sm:py-32"
    >
      <UContainer class="max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Products I’ve helped build"
          intro="Three chapters of my career, told as case studies — what the product was, what I owned, and what I shipped."
        />
        <div class="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <CaseStudyCard
            v-for="(s, i) in caseStudies"
            :key="s.slug"
            :study="s"
            :index="i"
          />
        </div>
      </UContainer>
    </section>

    <!-- Experience -->
    <section
      id="experience"
      class="scroll-mt-20 py-24 sm:py-32"
    >
      <UContainer class="max-w-6xl">
        <SectionHeading
          eyebrow="How I got here"
          title="Eight years, four teams, one through-line"
          intro="Consulting taught me to ship for other people; product teams taught me to own what I ship."
        />
        <ol class="mt-14 grid gap-6 md:grid-cols-2">
          <li
            v-for="c in chapters"
            :key="c.company"
            class="relative rounded-2xl border border-default bg-elevated/50 p-6"
          >
            <span
              class="font-display text-5xl font-semibold"
              :style="{ color: `hsl(${c.hue} 70% 72%)` }"
            >{{ c.label }}</span>
            <p class="eyebrow mt-4">
              {{ c.company }} · {{ c.period }}
            </p>
            <h3 class="mt-2 font-display text-xl font-semibold text-highlighted">
              {{ c.title }}
            </h3>
            <p class="mt-2 text-muted">
              {{ c.body[0] }}
            </p>
          </li>
        </ol>
        <UButton
          to="/about"
          label="Read the longer version"
          trailing-icon="i-lucide-arrow-right"
          variant="link"
          class="mt-8 px-0"
        />
      </UContainer>
    </section>

    <!-- Tech stack -->
    <section
      id="stack"
      class="scroll-mt-20 py-24 sm:py-32"
    >
      <UContainer class="max-w-6xl">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools that keep teams moving"
          intro="Front-end focused, with strong TypeScript foundations and enough backend to own a feature end to end."
        />
        <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="g in skills"
            :key="g.group"
          >
            <p class="eyebrow mb-3">
              {{ g.group }}
            </p>
            <div class="flex flex-wrap gap-2">
              <UBadge
                v-for="item in g.items"
                :key="item"
                :label="item"
                color="neutral"
                variant="outline"
                size="lg"
              />
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <ContactSection />
  </div>
</template>
