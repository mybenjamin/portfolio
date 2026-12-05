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
    r: +(rand() * rand() * 1.4 + 0.35).toFixed(2),
    o: +(0.25 + rand() * 0.75).toFixed(2),
    dur: `${(rand() * 4 + 2.5).toFixed(2)}s`,
    delay: `${(rand() * 5).toFixed(2)}s`
  }))
}

/** Four-point sparkle path centred on 0,0 with radius `s`. */
export function sparklePath(s: number) {
  const k = s * 0.14
  return `M0 ${-s} L${k} ${-k} L${s} 0 L${k} ${k} L0 ${s} L${-k} ${k} L${-s} 0 L${-k} ${-k} Z`
}

/** Top edge of a jagged, rocky ridge as a list of points (big swells + mid noise + fine jitter). */
export function ridgePoints(seed: number, width: number, base: number, amp: number, step = 14) {
  const rand = seeded(seed)
  const waves = Array.from({ length: 3 }, (_, i) => ({ f: (i + 1) * (0.6 + rand()), p: rand() * Math.PI * 2, a: 1 / (i + 1) }))
  const pts: [number, number][] = []
  let mid = 0
  for (let x = -40; x <= width + 40; x += step * (0.6 + rand() * 0.8)) {
    const t = x / width * Math.PI * 2
    const swell = waves.reduce((acc, w) => acc + Math.sin(t * w.f + w.p) * w.a, 0) / 1.8
    mid += (rand() - 0.5) * 0.5
    mid *= 0.9
    const jitter = (rand() - 0.5) * 0.12 + (rand() > 0.94 ? -rand() * 0.5 : 0)
    pts.push([+x.toFixed(1), +(base - (swell + mid + jitter) * amp).toFixed(1)])
  }
  return pts
}

export function linePath(pts: [number, number][]) {
  return pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
}

/** Close a ridge top edge down to `height` so it can be filled. */
export function ridgeFill(pts: [number, number][], height: number) {
  const first = pts[0]!
  const last = pts[pts.length - 1]!
  return `M${first[0]} ${height} ${linePath(pts).replace(/^M/, 'L')} L${last[0]} ${height} Z`
}
