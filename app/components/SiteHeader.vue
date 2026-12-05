<script setup lang="ts">
import { profile } from '~/data/site'

const { paused, toggle } = useMotion()
const route = useRoute()
const open = ref(false)

const links = [
  { label: 'Work', to: '/#work', description: 'Three case studies', match: (p: string) => p.startsWith('/work') },
  { label: 'Experience', to: '/#experience', description: 'How I got here', match: () => false },
  { label: 'About', to: '/about', description: 'The longer version', match: (p: string) => p === '/about' }
]

const y = ref(0)
function onScroll() {
  y.value = window.scrollY
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const scrolled = computed(() => y.value > 24)
// On the home page the hero carries its own CTA, so the header one waits
const showCta = computed(() => route.path !== '/' || y.value > 420)

watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 h-(--ui-header-height) border-b transition-[background-color,border-color,backdrop-filter] duration-300"
    :class="scrolled ? 'border-hairline bg-void/70 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-transparent'"
  >
    <div class="shell flex h-full items-center justify-between gap-6">
      <NuxtLink
        to="/"
        class="group flex items-center gap-3 py-1.5 text-cream"
        :aria-label="`${profile.name}, home`"
      >
        <AppLogo class="size-7 shrink-0 transition-transform duration-500 group-hover:rotate-[20deg]" />
        <span class="hidden text-[13px] tracking-[0.32em] uppercase sm:inline">{{ profile.name }}</span>
        <span class="text-[13px] tracking-[0.32em] uppercase sm:hidden">YB</span>
        <span class="-ml-1.5 mb-1.5 size-1 self-end rounded-full bg-coral" />
      </NuxtLink>

      <nav
        aria-label="Main"
        class="hidden items-center gap-7 md:flex"
      >
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="relative py-2.5 font-mono text-xs tracking-[0.06em] text-cream uppercase transition-colors hover:text-coral-hi"
          :aria-current="l.match(route.path) ? 'page' : undefined"
        >
          {{ l.label }}
          <span
            v-if="l.match(route.path)"
            class="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-cream"
          />
        </NuxtLink>
        <span class="h-4 w-px bg-line" />
        <button
          type="button"
          class="flex items-center gap-2 py-2.5 font-mono text-xs tracking-[0.06em] text-cream uppercase transition-colors hover:text-coral-hi"
          :aria-pressed="paused"
          @click="toggle"
        >
          <UIcon
            :name="paused ? 'i-lucide-play' : 'i-lucide-pause'"
            class="size-3.5"
          />
          {{ paused ? 'Play motion' : 'Pause motion' }}
        </button>
        <Transition
          enter-active-class="transition duration-300"
          enter-from-class="opacity-0 translate-y-1"
          leave-active-class="transition duration-200"
          leave-to-class="opacity-0"
        >
          <UButton
            v-if="showCta"
            to="/#contact"
            label="Get in touch"
            class="h-10 rounded-[10px] px-4 text-[15px]"
          />
        </Transition>
      </nav>

      <div class="flex items-center gap-3 md:hidden">
        <button
          type="button"
          class="grid size-10 place-items-center text-cream"
          :aria-label="paused ? 'Play motion' : 'Pause motion'"
          :aria-pressed="paused"
          @click="toggle"
        >
          <UIcon
            :name="paused ? 'i-lucide-play' : 'i-lucide-pause'"
            class="size-4"
          />
        </button>
        <USlideover
          v-model:open="open"
          title="Menu"
          :ui="{ content: 'bg-void ring-line', header: 'border-hairline', title: 'eyebrow', body: 'flex flex-col' }"
        >
          <button
            type="button"
            class="flex items-center gap-3 py-2 font-mono text-xs tracking-[0.06em] text-cream uppercase"
            aria-label="Open menu"
          >
            Menu
            <span class="flex w-5 flex-col gap-1.5">
              <span class="h-px w-full bg-cream" />
              <span class="h-px w-full bg-cream" />
            </span>
          </button>

          <template #body>
            <nav
              aria-label="Mobile"
              class="flex flex-col"
            >
              <NuxtLink
                v-for="l in links"
                :key="l.to"
                :to="l.to"
                class="border-b border-hairline py-5"
                @click="open = false"
              >
                <span class="block text-4xl tracking-tight text-cream">{{ l.label }}</span>
                <span class="eyebrow">{{ l.description }}</span>
              </NuxtLink>
            </nav>
            <UButton
              to="/#contact"
              label="Get in touch"
              size="xl"
              block
              class="mt-8 h-12"
              @click="open = false"
            />
            <div class="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-10">
              <a
                v-for="s in profile.socials"
                :key="s.to"
                :href="s.to"
                target="_blank"
                rel="noopener"
                class="link-line text-sm"
              >{{ s.label }} ↗</a>
            </div>
          </template>
        </USlideover>
      </div>
    </div>
  </header>
</template>
