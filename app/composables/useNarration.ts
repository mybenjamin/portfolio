/**
 * The voice-over's shared state. SiteNarrator does the playing; the nav's
 * sound button and the caption bar both read and flip it here.
 *
 *  muted    the visitor turned the voice off (kept in localStorage)
 *  blocked  the browser refused to play before the visitor interacted,
 *           so the caption bar offers a play button instead
 *  speaking a clip is playing right now
 */
export function useNarration() {
  const muted = useState('narration-muted', () => false)
  const blocked = useState('narration-blocked', () => false)
  const speaking = useState('narration-speaking', () => false)
  /* SiteNarrator sets this; the toggle asks it to start or stop */
  const kick = useState<number>('narration-kick', () => 0)

  function setMuted(on: boolean) {
    muted.value = on
    if (import.meta.client) localStorage.setItem('narration-muted', on ? '1' : '0')
    kick.value++
  }

  function toggle() {
    setMuted(!muted.value)
  }

  function restore() {
    if (!import.meta.client) return
    muted.value = localStorage.getItem('narration-muted') === '1'
  }

  return { muted, blocked, speaking, kick, setMuted, toggle, restore }
}
