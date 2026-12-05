/**
 * Stack: the three layers of the Superbalist storefront, drawn as plates in
 * a stack: internal APIs at the foot, the NestJS BFF in the middle, the Nuxt
 * UI on top. The plate under the pointer opens: everything above it lifts
 * clear (the top plate, chosen, lifts off on its own), staggered outwards
 * from it, and dashed guides drop between the
 * plates so the gap reads as a measured one. The slider is the lift, in
 * world units.
 *
 * The pattern: discrete items at different heights. Tweens, a stagger by
 * distance, and a hit test on each plate's resting top, so a plate lifting
 * out from under the pointer cannot flip the choice.
 */
const {
  Cam, clamp, extremes, facing, fit, prism, proj, rings, rrect, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const X0 = 0, X1 = 104, Y0 = 0, Y1 = 72, R = 9, B = 1.6, T = 6;
const REST = [0, 24, 50]; // a slight explode at rest: the BFF sits a little proud
const NAMES = ["apis", "bff", "ui"];

/** What sits on each plate's top: [x0, y0, x1, y1, r, h] in plate coordinates. */
const PARTS = [
  // internal APIs: four services standing on the foot plate
  [[14, 14, 30, 30, 8, 7], [40, 14, 56, 30, 8, 5], [14, 42, 30, 58, 8, 5], [40, 42, 56, 58, 8, 9], [68, 22, 92, 52, 6, 3]],
  // the BFF: one long gateway rail, with a short shelf beside it
  [[12, 28, 92, 42, 5, 3], [12, 50, 44, 60, 4, 2]],
  // the UI: a header, a column and two cards
  [[10, 10, 94, 20, 3, 2], [10, 26, 34, 62, 3, 2], [40, 26, 94, 42, 3, 2], [40, 48, 94, 62, 3, 2]],
];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let open = value;

  // fitted to the most open pose, the foot plate chosen, so nothing leaves the frame
  const C = Cam(45, 0.5, 1.85);
  const top = REST[2] + 44 + T + 9;
  fit(C, [[X0, Y0, 0], [X1, Y1, 0], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, top], [X1, Y1, top], [X1, Y0, top], [X0, Y1, top]], 200, 166);
  const P = proj(C), front = facing(C);
  const [ring, inner] = rings(X0, Y0, X1, Y1, R, B);
  const [left, right] = extremes(P, ring);

  const g = mk("g", {}, svg);
  const plates = REST.map((z0, i) => {
    const grp = mk("g", {}, g);
    // guides drop from this plate's two extremes to the one below: painted before this plate
    const guide = i > 0 ? mk("path", { class: "nf dash" }, grp) : null;
    const body = solid(grp);
    body.sil.classList.add("sil");
    body.cr.classList.add("nf", "lo");
    const parts = PARTS[i]
      .slice()
      .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
      .map(([a, b, c, d, r, h]) => {
        const s = solid(grp);
        s.sil.classList.add("sil");
        s.cr.classList.add("nf", "lo");
        return { s, rr: rings(a, b, c, d, r, 1), h };
      });
    return { z0, guide, body, parts, z: tween(z0) };
  });
  // one bright mark at rest: the BFF, the layer in between
  plates[1].body.sil.classList.add("hi");

  /** Draws every plate at its foot height zs[i], and each one's guides down to the plate below. */
  let last = "";
  function draw(zs) {
    const key = zs.map((z) => z.toFixed(2)).join();
    if (key === last) return; // nothing moved: leave the paths alone
    last = key;
    plates.forEach((p, i) => {
      const z = zs[i];
      put(p.body, prism(P, front, ring, inner, z, z + T));
      for (const q of p.parts) put(q.s, prism(P, front, q.rr[0], q.rr[1], z + T, z + T + q.h));
      if (p.guide) p.guide.setAttribute("d", [left, right].map((e) => seg(P(e.u, e.v, z), P(e.u, e.v, zs[i - 1] + T))).join(""));
    });
  }

  const loop = register(stage, (_dt, now) => {
    draw(plates.map((p) => tval(p.z, now)));
    return plates.some((p) => !tdone(p.z, now));
  });
  bag.add(loop.unregister);

  /** The plate whose RESTING top puts the pointer nearest its middle; -1 when it is over none. */
  function hit([sx, sy]) {
    let best = -1, bd = Infinity;
    REST.forEach((z0, i) => {
      const [x, y] = unproj(C, sx, sy, z0 + T);
      const dx = x - (X0 + X1) / 2, dy = y - (Y0 + Y1) / 2;
      const inside = Math.abs(dx) <= (X1 - X0) / 2 + 6 && Math.abs(dy) <= (Y1 - Y0) / 2 + 6;
      const d = Math.hypot(dx, dy);
      if (inside && d < bd) { bd = d; best = i; }
    });
    return best;
  }

  let act = -1;
  /** Opens plate a: every plate above it lifts by `open`, spreading out from a. -1 closes the stack. */
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    plates.forEach((p, i) => {
      tset(p.z, p.z0 + (a < 0 ? 0 : i > a ? open : i === a && a === 2 ? open * 0.5 : 0), now, Math.abs(i - Math.max(from, 0)) * 45);
      p.body.sil.classList.toggle("hi", a < 0 ? i === 1 : i === a);
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    loop.wake();
  }

  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { open = clamp(v, 0, 44); if (act >= 0) setActive(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "stack",
  means: "A storefront in three layers, APIs, BFF and UI: the layer under the pointer opens, and the ones above lift clear.",
  rules: [1, 2, 5, 6],
  range: [16, 30, 44],
  tour: [[200, 250], [200, 175], [200, 110], null],
  mount,
});
