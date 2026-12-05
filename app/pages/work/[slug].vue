<script setup lang="ts">
import { caseStudies } from '~/data/site'

const route = useRoute()
const index = computed(() => caseStudies.findIndex(c => c.slug === route.params.slug))
const study = computed(() => caseStudies[index.value])
if (!study.value) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}
const next = computed(() => caseStudies[(index.value + 1) % caseStudies.length]!)

useSeoMeta({
  title: () => study.value?.title,
  description: () => study.value?.summary,
  ogTitle: () => study.value?.title,
  ogDescription: () => study.value?.summary
})
</script>

<template>
  <article v-if="study">
    <header class="relative isolate overflow-hidden">
      <SkyScene
        :seed="index * 11 + 5"
        :hue="study.hue"
        :height="700"
        :planet="index % 2 === 0"
        class="-z-10"
      />
      <UContainer class="max-w-4xl pt-24 pb-44">
        <UButton
          to="/#work"
          icon="i-lucide-arrow-left"
          label="All work"
          variant="link"
          color="neutral"
          class="mb-8 px-0"
        />
        <p class="eyebrow">
          Case study · {{ study.company }} · {{ study.role }}
        </p>
        <h1 class="mt-4 font-display text-4xl leading-tight font-semibold text-balance text-highlighted sm:text-6xl">
          {{ study.title }}
        </h1>
        <span class="rule mt-6 w-24" />
        <p class="mt-6 text-lg text-pretty sm:text-xl">
          {{ study.lede }}
        </p>
      </UContainer>
    </header>

    <UContainer class="max-w-4xl py-16">
      <section aria-label="Snapshot">
        <ul class="grid gap-4 sm:grid-cols-3">
          <li
            v-for="s in study.stats"
            :key="s.label"
            class="rounded-2xl border border-default bg-elevated/50 p-5"
          >
            <p class="font-display text-2xl font-semibold text-primary">
              {{ s.value }}
            </p>
            <p class="mt-1 text-sm text-muted">
              {{ s.label }}
            </p>
          </li>
        </ul>
        <dl class="mt-10 grid gap-x-8 gap-y-4 border-y border-default py-8 sm:grid-cols-2">
          <div
            v-for="f in study.facts"
            :key="f.label"
          >
            <dt class="eyebrow">
              {{ f.label }}
            </dt>
            <dd class="mt-1 text-highlighted">
              {{ f.value }}
            </dd>
          </div>
        </dl>
      </section>

      <nav
        aria-label="Parts"
        class="mt-12"
      >
        <p class="eyebrow mb-3">
          Parts
        </p>
        <ol class="flex flex-wrap gap-2">
          <li
            v-for="(p, i) in study.parts"
            :key="p.title"
          >
            <UButton
              :to="`#p${i + 1}`"
              :label="`${String(i + 1).padStart(2, '0')} ${p.title}`"
              color="neutral"
              variant="soft"
              size="sm"
            />
          </li>
        </ol>
      </nav>

      <section
        v-for="(p, i) in study.parts"
        :id="`p${i + 1}`"
        :key="p.title"
        class="mt-16 scroll-mt-24"
      >
        <span
          class="font-display text-5xl font-semibold"
          :style="{ color: `hsl(${study.hue} 70% 72%)` }"
        >{{ String(i + 1).padStart(2, '0') }}</span>
        <h2 class="mt-2 font-display text-3xl font-semibold text-highlighted">
          {{ p.title }}
        </h2>
        <div class="mt-4 space-y-4 text-lg text-muted">
          <p
            v-for="b in p.body"
            :key="b"
          >
            {{ b }}
          </p>
          <ul
            v-if="p.bullets"
            class="list-disc space-y-2 pl-6"
          >
            <li
              v-for="b in p.bullets"
              :key="b"
            >
              {{ b }}
            </li>
          </ul>
        </div>
      </section>

      <div class="mt-16 flex flex-wrap gap-2">
        <UBadge
          v-for="t in study.stack"
          :key="t"
          :label="t"
          color="neutral"
          variant="outline"
          size="lg"
        />
      </div>

      <NuxtLink
        :to="`/work/${next.slug}`"
        class="group mt-20 block rounded-2xl border border-default bg-elevated/50 p-8 transition hover:border-primary/50"
      >
        <p class="eyebrow">Next case study</p>
        <p class="mt-2 flex items-center justify-between gap-4 font-display text-2xl font-semibold text-highlighted">
          {{ next.title }}
          <UIcon
            name="i-lucide-arrow-right"
            class="shrink-0 transition group-hover:translate-x-1"
          />
        </p>
      </NuxtLink>
    </UContainer>

    <ContactSection />
  </article>
</template>
