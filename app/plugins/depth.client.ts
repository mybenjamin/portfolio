/**
 * Scroll-linked depth and pointer tilt, shared by every 3D layer on the site.
 *
 * v-depth  sets --p on the element: where its centre sits against the
 *          viewport's centre, about -1 (below) to 1 (above). CSS turns that
 *          into translate3d / rotate per layer, so layers at different depths
 *          drift at different speeds.
 * v-tilt   sets --rx and --ry (degrees) from the pointer over the element,
 *          and clears them when the pointer leaves.
 *
 * Both stand still while motion is paused (html.motion-paused, which the
 * pause-motion toggle sets and which defaults to prefers-reduced-motion), and
 * the CSS only reads the variables outside that class, so the static layout
 * is the one with no variables at all.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const tracked = new Set<HTMLElement>()
  const visible = new Set<HTMLElement>()
  let frame = 0
  let io: IntersectionObserver | undefined

  const still = () => document.documentElement.classList.contains('motion-paused')
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function update() {
    frame = 0
    if (still()) return
    const vh = window.innerHeight
    for (const el of visible) {
      const r = el.getBoundingClientRect()
      const p = ((vh / 2) - (r.top + r.height / 2)) / vh
      el.style.setProperty('--p', Math.max(-1.5, Math.min(1.5, p)).toFixed(4))
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  function observer() {
    io ??= new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement
        if (e.isIntersecting) visible.add(el)
        else visible.delete(el)
      }
      schedule()
    }, { rootMargin: '20% 0px 20% 0px' })
    return io
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })

  nuxtApp.vueApp.directive<HTMLElement>('depth', {
    mounted(el) {
      tracked.add(el)
      observer().observe(el)
    },
    unmounted(el) {
      tracked.delete(el)
      visible.delete(el)
      io?.unobserve(el)
    }
  })

  const tilts = new WeakMap<HTMLElement, { move: (e: PointerEvent) => void, leave: () => void }>()

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('tilt', {
    mounted(el, binding) {
      const max = binding.value ?? 8
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || still()) return
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
        el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
      }
      const leave = () => {
        el.style.removeProperty('--rx')
        el.style.removeProperty('--ry')
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      tilts.set(el, { move, leave })
    },
    unmounted(el) {
      const t = tilts.get(el)
      if (!t) return
      el.removeEventListener('pointermove', t.move)
      el.removeEventListener('pointerleave', t.leave)
    }
  })

  /* drop every layer back to rest the moment motion is paused */
  const { paused } = useMotion()
  watch(paused, (on) => {
    if (!on) return schedule()
    for (const el of tracked) {
      for (const v of ['--p', '--rx', '--ry']) el.style.removeProperty(v)
    }
  })
})
