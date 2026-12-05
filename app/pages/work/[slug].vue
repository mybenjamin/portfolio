<script setup lang="ts">
import { caseStudies } from '~/data/site'

const route = useRoute()
const index = computed(() => caseStudies.findIndex(c => c.slug === route.params.slug))
const study = computed(() => caseStudies[index.value])
if (!study.value) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}
const next = computed(() => caseStudies[(index.value + 1) % caseStudies.length]!)
const kinds = ['gas', 'ocean', 'rocky'] as const
const pad = (n: number) => String(n).padStart(2, '0')

useSeoMeta({
  title: () => study.value?.title,
  description: () => study.value?.summary,
  ogTitle: () => study.value?.title,
  ogDescription: () => study.value?.summary
})

/* Scrollspy for the parts index */
const active = ref(0)
const parts = ref<HTMLElement[]>([])
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) active.value = parts.value.indexOf(e.target as HTMLElement)
    }
  }, { rootMargin: '-35% 0px -55% 0px' })
  parts.value.forEach(el => io!.observe(el))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <article
    v-if="study"
    class="relative isolate"
  >
    <SkyScene
      :seed="index * 7 + 2"
      :hue="200"
      :height="2400"
      :ridges="false"
      :stars="300"
      :sparkles="0"
      :milky-way="false"
      :haze="false"
      :fade="false"
      class="-z-10"
    />

    <header class="shell pt-32 sm:pt-40">
      <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p class="eyebrow">
            Case study · {{ study.company }} · {{ study.category.split(' · ')[0] }}
          </p>
          <h1 class="mt-4 text-[clamp(2.4rem,3.7vw,3.5rem)] leading-[1.1] tracking-[-0.026em] text-balance text-cream">
            {{ study.title }}
          </h1>
          <p class="mt-6 text-[clamp(1.125rem,1.4vw,1.26rem)] leading-[1.55] text-pretty">
            {{ study.lede }}
          </p>
        </div>
        <figure>
          <div class="relative aspect-[16/10] overflow-hidden rounded-[16px] border border-line bg-void">
            <img
              src="/art/cosmic-cliffs.webp"
              width="1600"
              height="1200"
              alt=""
              loading="eager"
              decoding="async"
              class="art-cliffs absolute inset-0 size-full object-cover"
              :style="{ objectPosition: ['50% 80%', '10% 72%', '90% 74%'][index % 3] }"
            >
            <div
              class="absolute top-[-18%] right-[-6%] w-[52%]"
              aria-hidden="true"
            >
              <PlanetOrb
                :kind="kinds[index % kinds.length]"
                :hue="study.hue"
                :seed="index * 5 + 3"
                :ring="index % 2 === 0"
                :tilt="-12"
                class="block w-full"
              />
            </div>
          </div>
          <figcaption class="mt-3 eyebrow text-[11px]">
            {{ study.company }} · {{ study.period }} · Backdrop: Cosmic Cliffs, NASA, ESA, CSA, STScI
          </figcaption>
        </figure>
      </div>

      <section
        class="mt-20"
        aria-labelledby="snapshot"
      >
        <h2
          id="snapshot"
          class="eyebrow"
        >
          Work to date
        </h2>
        <p class="mt-2">
          A snapshot of my part in {{ study.company }}.
        </p>
        <ul class="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-12">
          <li
            v-for="s in study.stats"
            :key="s.label"
            v-reveal
          >
            <b class="block text-[clamp(1.9rem,3.4vw,3.6rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance text-cream">{{ s.value }}</b>
            <span class="mt-3 block max-w-xs">{{ s.label }}</span>
          </li>
        </ul>
        <dl class="mt-14 grid gap-x-12 gap-y-8 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="f in study.facts"
            :key="f.label"
          >
            <dt class="eyebrow">
              {{ f.label }}
            </dt>
            <dd class="mt-1.5 text-[15px] leading-[1.45]">
              {{ f.value }}
            </dd>
          </div>
        </dl>
      </section>
    </header>

    <div class="shell mt-24 grid gap-10 lg:grid-cols-[200px_minmax(0,646px)]">
      <nav
        aria-label="Parts"
        class="hidden lg:block"
      >
        <div class="sticky top-32">
          <p class="eyebrow">
            Parts
          </p>
          <ol class="mt-4 space-y-1">
            <li
              v-for="(p, i) in study.parts"
              :key="p.title"
            >
              <a
                :href="`#p${i + 1}`"
                class="flex items-center gap-3 py-2 font-mono text-[13px] tracking-[0.06em] transition-colors hover:text-cream"
                :class="active === i ? 'text-cream' : 'text-sage'"
                :aria-current="active === i ? 'true' : undefined"
                :title="p.title"
              >
                <span
                  class="size-1.5 rounded-full transition-colors"
                  :class="active === i ? 'bg-coral' : 'bg-transparent'"
                />
                {{ pad(i + 1) }}
                <span class="sr-only">{{ p.title }}</span>
              </a>
            </li>
          </ol>
        </div>
      </nav>

      <div>
        <section
          v-for="(p, i) in study.parts"
          :id="`p${i + 1}`"
          ref="parts"
          :key="p.title"
          class="not-first:mt-24"
        >
          <span class="eyebrow">{{ pad(i + 1) }}</span>
          <h2
            v-reveal
            class="mt-2 text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.14] tracking-[-0.026em] text-balance text-cream"
          >
            {{ p.title }}
          </h2>
          <div class="mt-5 space-y-5 text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.65] text-pretty">
            <p
              v-for="b in p.body"
              :key="b"
              v-reveal
            >
              {{ b }}
            </p>
            <ul
              v-if="p.bullets"
              class="space-y-3"
            >
              <li
                v-for="b in p.bullets"
                :key="b"
                v-reveal
                class="flex gap-3"
              >
                <span class="mt-3 size-1.5 shrink-0 rounded-full bg-coral" />
                {{ b }}
              </li>
            </ul>
          </div>
        </section>

        <section class="mt-24">
          <span class="eyebrow">Built with</span>
          <p class="mt-3 text-[clamp(1.0625rem,1.3vw,1.1875rem)]">
            {{ study.stack.join(' · ') }}
          </p>
        </section>
      </div>
    </div>

    <div class="shell mt-28">
      <NuxtLink
        :to="`/work/${next.slug}`"
        class="group block border-t border-line pt-6 pb-4"
      >
        <span class="eyebrow">Next case study · {{ next.company }} · {{ next.category }}</span>
        <span class="mt-3 flex items-center justify-between gap-6">
          <span class="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] tracking-[-0.03em] text-balance text-cream transition-colors group-hover:text-paper">{{ next.title }}</span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-8 shrink-0 text-coral transition-transform duration-300 ease-out-soft group-hover:translate-x-2"
          />
        </span>
      </NuxtLink>
    </div>

    <ContactSection />
  </article>
</template>
