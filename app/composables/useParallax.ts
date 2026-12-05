import type { Ref } from 'vue'

/**
 * Scroll parallax for a layered scene. `shift(speed)` returns a transform
 * that moves a layer by `speed` × how far the scene has scrolled past the
 * top of the viewport. Disabled by the pause-motion toggle and by
 * prefers-reduced-motion.
 */
export function useParallax(root: Ref<HTMLElement | undefined>, enabled: () => boolean = () => true) {
  const { paused } = useMotion()
  const offset = ref(0)
  const reduce = ref(false)
  let frame = 0

  function onScroll() {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      if (!root.value) return
      const r = root.value.getBoundingClientRect()
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return
      offset.value = Math.max(-r.top, 0)
    })
  }

  onMounted(() => {
    reduce.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!enabled()) return
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  })

  function shift(speed: number) {
    if (!enabled() || paused.value || reduce.value || !speed) return undefined
    return { transform: `translate3d(0, ${(offset.value * speed).toFixed(1)}px, 0)` }
  }

  return { shift }
}
