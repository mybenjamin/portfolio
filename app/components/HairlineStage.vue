<script setup lang="ts">
/**
 * Mounts one Hairline figure (public/hairline/<name>.js) on the kernel in
 * public/hairline/kernel.js, the way the Hairline bench does. Client only:
 * the server renders the empty stage, and the frame around it holds its size.
 */
const props = defineProps<{ name: string, label: string }>()
const emit = defineEmits<{ read: [value: string] }>()

interface Figure {
  name: string
  means: string
  range: [number, number, number]
  mount: (ctx: { stage: HTMLElement, svg: SVGSVGElement, read: { textContent: string } }, value: number) => { set: (v: number) => void, destroy: () => void }
}
interface Kernel {
  inject: (root: Document) => void
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement
  setReducedMotion: (on: boolean) => void
}

const stage = ref<HTMLElement>()
const { paused } = useMotion()
let handle: ReturnType<Figure['mount']> | undefined
let kernel: Kernel | undefined

function loadKernel(): Promise<Kernel> {
  const w = window as unknown as { HL?: Kernel }
  if (w.HL) return Promise.resolve(w.HL)
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = '/hairline/kernel.js'
    s.onload = () => (w.HL ? resolve(w.HL) : reject(new Error('hairline: kernel did not load')))
    s.onerror = reject
    document.head.appendChild(s)
  })
}

function syncMotion() {
  if (!kernel) return
  kernel.setReducedMotion(paused.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}

onMounted(async () => {
  try {
    kernel = await loadKernel()
    const code = await (await fetch(`/hairline/${props.name}.js`)).text()
    const el = stage.value
    if (!el) return
    const run = (figure: Figure) => {
      kernel!.inject(document)
      el.setAttribute('data-hairline', figure.name)
      const svg = kernel!.mk('svg', { 'viewBox': '0 0 400 320', 'aria-hidden': 'true' }, el)
      let text = ''
      const read = {
        get textContent() { return text },
        set textContent(v: string) {
          text = v ?? ''
          emit('read', text)
        }
      }
      handle = figure.mount({ stage: el, svg, read }, figure.range[1])
      if (!text) read.textContent = 'rest'
    }
    // The figure file reads HL and calls hairline(figure); give it both as locals.
    new Function('HL', 'hairline', code)(kernel, run)
    syncMotion()
  } catch (e) {
    console.warn('hairline:', e)
  }
})

watch(paused, syncMotion)
onBeforeUnmount(() => handle?.destroy())
</script>

<template>
  <div
    ref="stage"
    class="bp-hairline"
    role="img"
    :aria-label="label"
  />
</template>

<style>
.bp-hairline {
  display: block;
  position: relative;
  aspect-ratio: 5 / 4;
  touch-action: pan-y;
  user-select: none;
  --hairline-plate: var(--color-paper);
  --hairline-hi: var(--color-ink);
  --hairline-edge: var(--color-ink-2);
  --hairline-mid: var(--color-muted);
  --hairline-lo: color-mix(in oklab, var(--color-ink) 42%, transparent);
  --hairline-stroke: 1.1;
}
</style>
