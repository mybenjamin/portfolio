/**
 * Light or dark sheet. Dark is the default; a choice is kept in
 * localStorage and set as html[data-theme] (tokens.css).
 * An inline script in nuxt.config sets the attribute before first paint.
 */
export function useTheme() {
  const choice = useState<'light' | 'dark' | null>('theme-choice', () => null)
  const dark = useState('theme-dark', () => true)

  function apply() {
    const el = document.documentElement
    if (choice.value) el.dataset.theme = choice.value
    else delete el.dataset.theme
    dark.value = choice.value !== 'light'
  }

  function toggle() {
    choice.value = dark.value ? 'light' : 'dark'
    localStorage.setItem('theme', choice.value)
    apply()
  }

  function restore() {
    if (!import.meta.client) return
    const stored = localStorage.getItem('theme')
    choice.value = stored === 'light' || stored === 'dark' ? stored : null
    apply()
  }

  return { dark, toggle, restore }
}
