<script setup lang="ts">
import { certifications, chapters, lookingFor, profile, skills } from '~/data/site'

useSeoMeta({
  title: 'About',
  ogTitle: `About · ${profile.name}`,
  description: `How ${profile.name} got here: eight years of frontend and full stack work in Cape Town.`
})

const kinds = ['gas', 'ocean', 'rocky', 'gas'] as const

/* Dashed orbit trail that links each chapter's planet to the next */
const list = ref<HTMLElement>()
const orbs = ref<HTMLElement[]>([])
const trail = ref('')
const size = ref({ w: 0, h: 0 })

function draw() {
  if (!list.value) return
  const box = list.value.getBoundingClientRect()
  size.value = { w: box.width, h: box.height }
  const pts = orbs.value.map((el) => {
    const r = el.getBoundingClientRect()
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, r: r.width / 2 }
  })
  if (pts.length < 2) return
  let d = `M${pts[0]!.x} ${pts[0]!.y - pts[0]!.r * 1.25}`
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]!
    const n = pts[i + 1]
    // swing around the far side of this planet, then on to the next one
    const side = p.x < box.width / 2 ? -1 : 1
    d += ` C${p.x + side * p.r * 1.6} ${p.y - p.r * 0.9} ${p.x + side * p.r * 1.6} ${p.y + p.r * 0.9} ${p.x} ${p.y + p.r * 1.25}`
    if (n) d += ` C${p.x} ${p.y + p.r * 2.6} ${n.x} ${n.y - n.r * 2.6} ${n.x} ${n.y - n.r * 1.25}`
  }
  trail.value = d
}

let ro: ResizeObserver | undefined
onMounted(() => {
  ro = new ResizeObserver(draw)
  if (list.value) ro.observe(list.value)
  draw()
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div class="relative isolate">
    <SkyScene
      :seed="23"
      :hue="200"
      :height="2400"
      :ridges="false"
      :stars="320"
      :milky-way="false"
      :haze="false"
      :fade="false"
      class="-z-10"
    />

    <header class="shell pt-36 pb-20 sm:pt-44">
      <SectionHeading
        as="h1"
        eyebrow="About"
        title="How I got here"
      />
      <div class="mt-6 max-w-xl space-y-4 text-pretty">
        <p>I’m {{ profile.name }}, a {{ profile.role.toLowerCase() }} in {{ profile.location }}.</p>
        <p>I started in consulting, building Vue front-ends and admin tools for clients, and moved into product teams where I could own what I build. Each chapter below added something I still use every day.</p>
      </div>
    </header>

    <section
      class="shell pb-24"
      aria-labelledby="longer"
    >
      <h2
        id="longer"
        class="eyebrow"
      >
        The longer version
      </h2>

      <div
        ref="list"
        class="relative mt-10"
      >
        <svg
          v-if="trail"
          class="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
          :width="size.w"
          :height="size.h"
          aria-hidden="true"
        >
          <path
            :d="trail"
            fill="none"
            stroke="var(--color-cream)"
            stroke-opacity="0.5"
            stroke-width="1.2"
            stroke-dasharray="2 6"
            stroke-linecap="round"
          />
        </svg>

        <ol class="space-y-24 lg:space-y-16">
          <li
            v-for="(c, i) in chapters"
            :key="c.company"
            class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
          >
            <div
              class="flex justify-center"
              :class="i % 2 ? 'lg:order-2' : ''"
            >
              <div
                ref="orbs"
                v-reveal
                class="w-[min(64vw,340px)]"
              >
                <PlanetOrb
                  :kind="kinds[i % kinds.length]"
                  :hue="c.hue"
                  :seed="i * 5 + 2"
                  :ring="i === 0"
                  :tilt="-16"
                  class="block w-full"
                />
              </div>
            </div>
            <div
              class="max-w-[520px]"
              :class="i % 2 ? 'lg:order-1' : ''"
            >
              <p
                v-reveal
                class="eyebrow"
              >
                <span class="text-coral">{{ c.label }}</span> · {{ c.company }} · {{ c.period }}
              </p>
              <h3
                v-reveal
                class="mt-3 text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.14] font-medium tracking-[-0.02em] text-balance text-cream"
              >
                {{ c.title }}
              </h3>
              <div class="mt-4 space-y-4 text-lg text-pretty text-paper/90">
                <p
                  v-for="b in c.body"
                  :key="b"
                  v-reveal="0.05"
                >
                  {{ b }}
                </p>
              </div>
              <p
                v-reveal="0.1"
                class="mt-6 font-mono text-[11px] tracking-[0.06em] text-coral uppercase"
              >
                <span class="text-cream">+</span> · Picked up: {{ c.pickedUp }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section
      class="shell pb-32"
      aria-label="What I’m looking for"
    >
      <div class="grid gap-12 border-t border-line pt-14 md:grid-cols-3">
        <div v-reveal>
          <h2 class="eyebrow">
            What I’m looking for
          </h2>
          <ul class="mt-5 space-y-4">
            <li
              v-for="l in lookingFor"
              :key="l"
              class="flex gap-3 text-pretty"
            >
              <span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral" />
              {{ l }}
            </li>
          </ul>
        </div>
        <div v-reveal="0.05">
          <h2 class="eyebrow">
            Day to day
          </h2>
          <p class="mt-5 text-pretty">
            {{ skills[0]!.items.slice(0, 4).join(', ') }} and {{ skills[1]!.items[0] }}, plus {{ skills[2]!.items.slice(0, 2).join(' and ') }} when a feature needs it.
          </p>
          <h2 class="mt-10 eyebrow">
            Certification
          </h2>
          <ul class="mt-5 space-y-2">
            <li
              v-for="c in certifications"
              :key="c"
            >
              {{ c }}
            </li>
          </ul>
        </div>
        <div
          v-reveal="0.1"
          class="flex flex-col items-start gap-3"
        >
          <h2 class="eyebrow">
            Next steps
          </h2>
          <UButton
            :to="profile.resume"
            external
            target="_blank"
            label="Download résumé (PDF)"
            size="xl"
            class="mt-2 h-12 px-6"
          />
          <UButton
            to="/#work"
            label="See my work"
            color="neutral"
            variant="outline"
            size="xl"
            class="h-12 px-6"
          />
        </div>
      </div>
    </section>

    <ContactSection />
  </div>
</template>
