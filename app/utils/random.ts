/** Small deterministic PRNG so SSR and client render the same stars. */
export function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makeStars(count: number, seed: number, width: number, height: number) {
  const rand = seeded(seed)
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: +(rand() * width).toFixed(1),
    y: +(rand() * height).toFixed(1),
    r: +(rand() * 1.3 + 0.3).toFixed(2),
    dur: `${(rand() * 4 + 2.5).toFixed(2)}s`,
    delay: `${(rand() * 5).toFixed(2)}s`
  }))
}

/** Build a smooth ridge path across `width`, filled down to `height`. */
export function ridgePath(seed: number, width: number, height: number, base: number, amp: number, points = 9) {
  const rand = seeded(seed)
  const step = width / (points - 1)
  const ys = Array.from({ length: points }, () => base - rand() * amp)
  let d = `M0 ${height} L0 ${ys[0]!.toFixed(1)}`
  for (let i = 1; i < points; i++) {
    const x0 = (i - 1) * step
    const x1 = i * step
    const cx = (x0 + x1) / 2
    d += ` C${cx.toFixed(1)} ${ys[i - 1]!.toFixed(1)} ${cx.toFixed(1)} ${ys[i]!.toFixed(1)} ${x1.toFixed(1)} ${ys[i]!.toFixed(1)}`
  }
  return `${d} L${width} ${height} Z`
}
