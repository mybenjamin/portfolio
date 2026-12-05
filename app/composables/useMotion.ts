/** Site-wide "pause motion" preference, persisted in localStorage. */
export function useMotion() {
  const paused = useState('motion-paused', () => false)

  function toggle() {
    paused.value = !paused.value
    if (import.meta.client) {
      localStorage.setItem('motion-paused', paused.value ? '1' : '0')
    }
  }

  function restore() {
    if (!import.meta.client) return
    const stored = localStorage.getItem('motion-paused')
    if (stored !== null) {
      paused.value = stored === '1'
    } else {
      paused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
  }

  return { paused, toggle, restore }
}
