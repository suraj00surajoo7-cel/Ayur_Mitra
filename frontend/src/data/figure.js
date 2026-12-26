/**
 * figure.js – pose-driven illustration engine for the yoga figures.
 *
 * A pose is described with ABSOLUTE segment angles (degrees, screen space:
 * 0 = right, 90 = down, 180 = left, -90 = up). The engine places every body
 * landmark with forward kinematics (and 2-bone IK when a hand has to reach a
 * foot / knee / ear) and then paints a *finished* flat illustration of a woman
 * in mauve yoga wear:
 *
 *   • tapered, softly shaded limbs (thigh → knee → calf bulge → ankle), no joint dots
 *   • a contoured torso with waist, bust and hip profile, tank top + high-waist leggings
 *   • hands, bare feet, neck, ears and a full face (closed eyes, brows, nose, lips, blush)
 *   • hair with a bun and a soft ground shadow
 *
 *   side view  : a1/l1 = limbs nearest the viewer, a2/l2 = far limbs
 *   front view : a1/l1 = limbs on the figure's right (+p side), a2/l2 = left
 *
 * No imports: the same module runs in the browser and in node (scripts/pose-sheet.mjs).
 * Output primitives:  fill | line | ell | circle   (see <FigureShapes/> in YogaFigure.jsx)
 */

// ---------------------------------------------------------------- palette
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (h, to, k) => '#' + hex(h).map((v, i) => Math.round(v + (hex(to)[i] - v) * k).toString(16).padStart(2, '0')).join('')
const tone = (base, dark = '#3a2547') => ({ base, shade: mix(base, dark, 0.24), hi: mix(base, '#ffffff', 0.32) })

const SKIN = '#efc19e', TOP = '#c6a6d8', LEGS = '#8e64a6', HAIR = '#4a2f2b'
const T = {
  skin: tone(SKIN, '#8a4f3a'), skinFar: tone(mix(SKIN, '#7a4a38', 0.2), '#7a4630'),
  top: tone(TOP), topFar: tone(mix(TOP, '#2a1838', 0.14)),
  legs: tone(LEGS), legsFar: tone(mix(LEGS, '#1f1030', 0.2)),
  hair: tone(HAIR, '#1a0e0c'),
}
export const COLORS = { skin: SKIN, top: TOP, legs: LEGS, hair: HAIR, mat: '#cdd9b6' }

// ---------------------------------------------------------------- body proportions
const LEN = { torso: 34, neck: 5, head: 8.4, ua: 17, fa: 15.5, th: 25, sh: 23.5, ft: 10 }

// ---------------------------------------------------------------- tiny vector maths
const rad = (a) => (a * Math.PI) / 180
const deg = (v) => (Math.atan2(v[1], v[0]) * 180) / Math.PI
const dir = (a) => [Math.cos(rad(a)), Math.sin(rad(a))]
const add = (p, v, l = 1) => [p[0] + v[0] * l, p[1] + v[1] * l]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const len = (v) => Math.hypot(v[0], v[1])
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const q = (n) => Math.round(n * 10) / 10
const pt = (p) => `${q(p[0])} ${q(p[1])}`
const smooth = (t) => t * t * (3 - 2 * t)
const LIGHT = [-0.55, -0.83]                      // light comes from the upper left

/** piecewise-smooth interpolation through [[t, value], ...] */
function profile(stops, t) {
  if (t <= stops[0][0]) return stops[0][1]
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [t0, v0] = stops[i - 1], [t1, v1] = stops[i]
      return v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0))
    }
  }
  return stops[stops.length - 1][1]
}

/** outline of the convex hull of two circles (a tapered, rounded limb segment) */
function hull(c0, r0, c1, r1) {
  const dx = c1[0] - c0[0], dy = c1[1] - c0[1], d = Math.hypot(dx, dy)
  const circle = (c, r) => `M${q(c[0] - r)} ${q(c[1])}a${q(r)} ${q(r)} 0 1 0 ${q(2 * r)} 0a${q(r)} ${q(r)} 0 1 0 ${q(-2 * r)} 0Z`
  if (d <= Math.abs(r0 - r1) + 0.05) return r0 >= r1 ? circle(c0, r0) : circle(c1, r1)
  const phi = Math.atan2(dy, dx), al = Math.acos((r0 - r1) / d)
  const p = (c, r, a) => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]
  const a0 = p(c0, r0, phi + al), a1 = p(c1, r1, phi + al), b1 = p(c1, r1, phi - al), b0 = p(c0, r0, phi - al)
  return `M${pt(a0)}L${pt(a1)}A${q(r1)} ${q(r1)} 0 ${al > Math.PI / 2 ? 1 : 0} 0 ${pt(b1)}L${pt(b0)}A${q(r0)} ${q(r0)} 0 ${al < Math.PI / 2 ? 1 : 0} 0 ${pt(a0)}Z`
}

/** two-bone IK: returns the elbow/knee for a root, a target, lengths and a bend side (+1/-1) */
function ik(root, target, l1, l2, bend) {
  let d = sub(target, root)
  let dist = len(d)
  const max = l1 + l2 - 0.01
  if (dist > max) { d = [(d[0] / dist) * max, (d[1] / dist) * max]; dist = max }
  if (dist < 1) dist = 1
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist)
  const h = Math.sqrt(Math.max(l1 * l1 - a * a, 0))
  const u = [d[0] / dist, d[1] / dist]
  const mid = [root[0] + u[0] * a, root[1] + u[1] * a]
  return { elbow: [mid[0] - u[1] * h * bend, mid[1] + u[0] * h * bend], wrist: [root[0] + d[0], root[1] + d[1]] }
}

export function buildFigure(pose) {
  const P = []                                   // drawing primitives (back to front)
  const pts = []                                 // every painted point [x, y, radius] for the bounding box
  const bb = (p, r = 0) => pts.push([p[0], p[1], r])
  const face = pose.face || 1
  const front = pose.view === 'front'
  const T0 = pose.torso ?? -90, HD = pose.head || 0
  const H0 = [0, 0]
  const tdir = dir(T0)
  const neck = add(H0, tdir, LEN.torso)
  const pdir = dir(T0 + 90)                       // sideways (right of an upright figure)
  const hdir = dir(T0 + HD)                       // neck -> head ("up" for the head)
  const fdir = dir(T0 + HD + 90 * face)           // direction the face points (side view)
  const headC = add(neck, hdir, LEN.neck + LEN.head)

  const hips = front ? [add(H0, pdir, 5.2), add(H0, pdir, -5.2)] : [H0, H0]
  const sh0 = add(neck, tdir, -3)
  const shoulders = front
    ? [add(sh0, pdir, 8.4), add(sh0, pdir, -8.4)]
    : [sh0, add(sh0, [-face * 2.2, -1.4], 1)]

  // ---- legs: [thigh, shin, foot] angles -> knee, ankle, toe
  const legs = [pose.l1, pose.l2].map((l, i) => {
    if (!l) return null
    const k = add(hips[i], dir(l[0]), LEN.th)
    const a = add(k, dir(l[1]), LEN.sh)
    const t = add(a, dir(l[2] ?? 0), LEN.ft)
    return { hip: hips[i], k, a, t }
  })

  // ---- arms (angles or IK reach)
  const anchors = {
    head: headC,
    nose: add(headC, dir(T0 + HD + 90 * face), 7),
    lap: front ? [0, 7] : add(H0, dir(T0 + 90 * face), 10),
    ear1: add(headC, pdir, LEN.head + 1), ear2: add(headC, pdir, -(LEN.head + 1)),
  }
  const target = (name) => {
    const m = /^(ankle|toe|knee)([12])$/.exec(name)
    if (m) { const lg = legs[+m[2] - 1]; return lg && lg[{ ankle: 'a', toe: 't', knee: 'k' }[m[1]]] }
    if (name.startsWith('abs:')) { const [x, y] = name.slice(4).split(',').map(Number); return [x, y] }
    return anchors[name]
  }
  const arms = [pose.a1, pose.a2].map((ar, i) => {
    if (!ar) return null
    const S = shoulders[i]
    if (ar.reach) {
      const { elbow, wrist } = ik(S, target(ar.reach), LEN.ua, LEN.fa, ar.bend ?? (i === 0 ? 1 : -1) * face)
      return { s: S, e: elbow, w: wrist, ang: deg(sub(wrist, elbow)) }
    }
    const e = add(S, dir(ar[0]), LEN.ua)
    const w = add(e, dir(ar[1]), LEN.fa)
    return { s: S, e, w, ang: ar[1] }
  })

  const far = (i) => (!front && i === 1)

  // ---------------------------------------------------------------- painting helpers
  const fill = (d, c, o) => P.push({ k: 'fill', d, c, o })
  const line = (d, c, w, o) => P.push({ k: 'line', d, c, w, o })
  const ell = (c, rx, ry, rot, col, o) => { P.push({ k: 'ell', cx: q(c[0]), cy: q(c[1]), rx: q(rx), ry: q(ry), rot: q(rot), c: col, o }); bb(c, Math.max(rx, ry)) }
  const circ = (c, r, col, o) => { P.push({ k: 'circle', cx: q(c[0]), cy: q(c[1]), r: q(r), c: col, o }); bb(c, r) }

  /** a limb: chain of tapered segments [c0, r0, c1, r1]; shade → body → highlight keeps joints seamless */
  const chain = (segs, tn) => {
    segs.forEach(([a, ra, b, rb]) => { fill(hull(a, ra, b, rb), tn.shade); bb(a, ra); bb(b, rb) })
    segs.forEach(([a, ra, b, rb]) => fill(hull(add(a, LIGHT, ra * 0.24), ra * 0.74, add(b, LIGHT, rb * 0.24), rb * 0.74), tn.base))
    segs.forEach(([a, ra, b, rb]) => { if (rb > 1.6) fill(hull(add(a, LIGHT, ra * 0.5), ra * 0.26, add(b, LIGHT, rb * 0.5), rb * 0.26), tn.hi, 0.36) })
  }

  // ---------------------------------------------------------------- limbs
  const drawArm = (i) => {
    const A = arms[i]; if (!A) return
    const tn = far(i) ? T.skinFar : T.skin
    chain([[A.s, 3.9, A.e, 3.0], [A.e, 3.0, A.w, 2.2]], tn)
    const hc = add(A.w, dir(A.ang), 2.5)                       // hand + thumb
    ell(hc, 3.2, 2.0, A.ang, tn.base)
    ell(add(add(hc, dir(A.ang), 0.4), dir(A.ang + 90 * (i === 0 ? 1 : -1)), 1.6), 1.7, 0.9, A.ang + 25, tn.shade, 0.8)
    ell(add(hc, LIGHT, 0.7), 1.7, 0.8, A.ang, tn.hi, 0.45)
  }
  const drawLeg = (i) => {
    const L = legs[i]; if (!L) return
    const skin = far(i) ? T.skinFar : T.skin, lg = far(i) ? T.legsFar : T.legs
    const calf = lerp(L.k, L.a, 0.3), cuff = lerp(L.k, L.a, 0.84)
    chain([[cuff, 2.7, L.a, 2.4], [L.a, 2.5, L.t, 1.5]], skin)              // ankle + foot
    ell(add(L.a, dir(deg(sub(L.t, L.a))), 5), 5.2, 1.7, deg(sub(L.t, L.a)), skin.shade, 0.35)   // arch shadow
    chain([[L.hip, 6.4, L.k, 4.5], [L.k, 4.5, calf, 4.9], [calf, 4.9, cuff, 3.1]], lg)  // leggings
  }

  // ---------------------------------------------------------------- torso
  /** builds a body polygon from a centre line + front/back half-widths, for t in [t0,t1] */
  const body = (centre, nrm, rF, rB) => {
    const poly = (t0, t1, n = 14) => {
      const L = [], R = []
      for (let s = 0; s <= n; s++) {
        const t = t0 + ((t1 - t0) * s) / n, c = centre(t), nn = nrm(t)
        L.push(add(c, nn, rF(t))); R.push(add(c, nn, -rB(t)))
      }
      return { L, R }
    }
    const path = ({ L, R }) => `M${[...L, ...R.reverse()].map(pt).join('L')}Z`
    const paint = (t0, t1, tn) => {
      const pl = poly(t0, t1); [...pl.L, ...pl.R].forEach((p) => bb(p, 0.5))
      fill(path(pl), tn.base)
      // shading: darker band along the far edge, soft highlight along the lit edge
      const dark = poly(t0, t1), lite = poly(t0, t1)
      const band = (pl2, side, a, b) => {
        const e = [], f = []
        for (let s = 0; s < pl2.L.length; s++) {
          const t = t0 + ((t1 - t0) * s) / 14, c = centre(t), nn = nrm(t), w = side > 0 ? rF(t) : rB(t)
          e.push(add(c, nn, side * w * a)); f.push(add(c, nn, side * w * b))
        }
        return `M${[...e, ...f.reverse()].map(pt).join('L')}Z`
      }
      const lightSide = nrm(0.5)[0] * LIGHT[0] + nrm(0.5)[1] * LIGHT[1] >= 0 ? 1 : -1
      fill(band(dark, -lightSide, 0.42, 1), tn.shade, 0.55)
      fill(band(lite, lightSide, 0.5, 0.82), tn.hi, 0.42)
    }
    return paint
  }

  const drawTorso = () => {
    let paint
    if (front) {
      const w = (t) => profile([[0, 8.2], [0.12, 7.3], [0.3, 6.7], [0.62, 5.0], [1, 6.9]], t)
      paint = body((t) => lerp(sh0, H0, t), () => pdir, w, w)
    } else {
      const arch = pose.arch || 0
      const m = [(H0[0] + neck[0]) / 2, (H0[1] + neck[1]) / 2]
      const C = add(m, dir(T0 + 90), arch * 2)                 // control point of the spine curve
      const centre = (t) => [(1 - t) ** 2 * H0[0] + 2 * (1 - t) * t * C[0] + t * t * neck[0], (1 - t) ** 2 * H0[1] + 2 * (1 - t) * t * C[1] + t * t * neck[1]]
      const tangent = (t) => { const v = [2 * (1 - t) * (C[0] - H0[0]) + 2 * t * (neck[0] - C[0]), 2 * (1 - t) * (C[1] - H0[1]) + 2 * t * (neck[1] - C[1])]; return deg(v) }
      const rF = (t) => profile([[0, 6.8], [0.2, 6.4], [0.42, 5.5], [0.64, 7.9], [0.84, 6.4], [1, 4.6]], t)
      const rB = (t) => profile([[0, 7.6], [0.2, 7.8], [0.42, 5.7], [0.64, 6.3], [0.86, 5.8], [1, 4.6]], t)
      paint = body(centre, (t) => dir(tangent(t) + 90 * face), rF, rB)
    }
    const topT = far(0) ? T.topFar : T.top
    paint(0, 0.46, T.legs)                       // high-waist leggings
    paint(0.4, 1, topT)                          // tank top
    // top hem highlight + neckline scoop
    circ(add(neck, tdir, -1), 3.7, T.skin.base)
    circ(add(add(neck, tdir, -1.4), LIGHT, 0.6), 1.9, T.skin.hi, 0.4)
  }

  // ---------------------------------------------------------------- head
  const drawHead = () => {
    // neck
    chain([[add(neck, tdir, -2), 3.1, add(neck, hdir, LEN.neck + 2), 2.7]], T.skin)
    if (front) {
      const fl = (x, u) => add(add(headC, pdir, x), hdir, u)
      const rot = deg(pdir), skin = T.skin
      circ(fl(0, 10.3), 4.4, T.hair.base)                                  // top bun
      circ(add(fl(-1.2, 11.6), LIGHT, 0.2), 1.5, T.hair.hi, 0.45)
      ell(fl(0, 0.9), 8.1, 8.8, rot, T.hair.base)                          // hair mass
      ell(fl(-6.9, 0), 1.3, 2.1, rot, skin.shade); ell(fl(6.9, 0), 1.3, 2.1, rot, skin.shade)   // ears
      ell(fl(0, -0.5), 6.7, 8.3, rot, skin.base)                           // face
      ell(fl(0, -6.8), 4, 1.9, rot, skin.shade, 0.28)                      // chin shade
      ell(fl(-1.6, 2.2), 3.2, 3.6, rot, skin.hi, 0.3)                      // forehead light
      ell(fl(0, 6.2), 7.2, 3.1, rot, T.hair.base)                          // fringe
      line(`M${pt(fl(-5.5, 5.4))}Q${pt(fl(0, 8.4))} ${pt(fl(5.5, 5.4))}`, T.hair.hi, 0.9, 0.5)
      ell(fl(-6.8, 1.2), 1.7, 5, rot, T.hair.base); ell(fl(6.8, 1.2), 1.7, 5, rot, T.hair.base)  // side hair
      ;[-1, 1].forEach((s) => {
        line(`M${pt(fl(s * 4.7, 1.0))}Q${pt(fl(s * 3.2, -0.5))} ${pt(fl(s * 1.7, 1.0))}`, '#3a2420', 0.95)     // closed eyes
        line(`M${pt(fl(s * 5.0, 3.1))}Q${pt(fl(s * 3.2, 4.2))} ${pt(fl(s * 1.5, 3.3))}`, T.hair.base, 0.8, 0.75)  // brows
        circ(fl(s * 4.2, -2.3), 1.7, '#f08a86', 0.3)                                                           // blush
      })
      line(`M${pt(fl(0.2, 0.6))}Q${pt(fl(0.9, -1.5))} ${pt(fl(-0.2, -1.9))}`, skin.shade, 0.8)                  // nose
      line(`M${pt(fl(-1.9, -3.9))}Q${pt(fl(0, -5.3))} ${pt(fl(1.9, -3.9))}`, '#c4646f', 1.15)                  // gentle smile
      if (pose.tongue) ell(fl(0, -6.2), 1.8, 2.4, rot, '#d9657a')
      bb(headC, LEN.head + 4)
    } else {
      const sl = (f, u) => add(add(headC, fdir, f), hdir, u)
      const rot = deg(fdir), skin = T.skin
      circ(sl(-5.2, 6.6), 4.4, T.hair.base)                                // bun at the back
      circ(add(sl(-6.2, 7.6), LIGHT, 0.2), 1.5, T.hair.hi, 0.45)
      ell(sl(-1.2, 0.6), 8.5, 9.0, rot, T.hair.base)                       // hair mass
      ell(sl(1.0, -0.3), 7.0, 8.3, rot, skin.base)                         // face
      ell(sl(1.8, -6.6), 4.6, 1.8, rot, skin.shade, 0.28)                  // jaw shade
      ell(sl(3, 2.8), 3.4, 3.2, rot, skin.hi, 0.28)                        // cheek/forehead light
      ell(sl(-0.9, 6.1), 7.4, 3.4, rot, T.hair.base)                       // fringe
      line(`M${pt(sl(-5, 6.4))}Q${pt(sl(1, 9.0))} ${pt(sl(6.2, 5.2))}`, T.hair.hi, 0.9, 0.5)
      ell(sl(-1.2, -0.6), 1.4, 2.1, rot, skin.shade)                       // ear
      circ(sl(7.9, -0.9), 1.5, skin.base)                                  // nose
      line(`M${pt(sl(3.7, 1.5))}Q${pt(sl(4.9, 0.2))} ${pt(sl(6.0, 1.4))}`, '#3a2420', 0.95)                    // closed eye
      line(`M${pt(sl(3.4, 3.4))}Q${pt(sl(4.9, 4.4))} ${pt(sl(6.4, 3.6))}`, T.hair.base, 0.8, 0.75)            // brow
      circ(sl(4.4, -2.6), 1.8, '#f08a86', 0.3)                             // blush
      line(`M${pt(sl(5.6, -4.3))}Q${pt(sl(6.5, -4.6))} ${pt(sl(7.1, -4.0))}`, '#c4646f', 1.15)                 // lips
      if (pose.tongue) ell(sl(7.5, -6.6), 1.8, 2.8, rot + 70, '#d9657a')
      bb(headC, LEN.head + 4)
    }
  }

  // ---------------------------------------------------------------- back-to-front drawing order
  if (!front) { drawArm(1); drawLeg(1) }
  drawTorso()
  if (front) { drawLeg(1); drawLeg(0) } else drawLeg(0)
  if (front) { drawArm(1); drawArm(0) } else drawArm(0)
  drawHead()

  // ---------------------------------------------------------------- bounding box + ground shadow
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
  pts.forEach(([x, y, r]) => { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r) })
  P.unshift({ k: 'ell', cx: q((x0 + x1) / 2), cy: q(y1 - 0.6), rx: q((x1 - x0) * 0.46), ry: 2.4, rot: 0, c: '#4b3a2c', o: 0.13 })
  return { prims: P, bbox: [x0, y0, x1, y1], flip: face < 0 }
}

/**
 * Fit a figure into a box. Returns { transform } placing the figure centred with
 * its lowest point on the mat.
 */
export function fitFigure(fig, box = { w: 190, h: 128, pad: 6, maxScale: 1.35 }) {
  const [x0, y0, x1, y1] = fig.bbox
  const w = x1 - x0, h = y1 - y0
  const s = Math.min((box.w - box.pad * 2) / w, (box.h - box.pad * 2) / h, box.maxScale || 1.35)
  const cx = (x0 + x1) / 2
  const tx = box.w / 2 - cx * s
  const ty = box.h - box.pad - y1 * s
  const flip = fig.flip ? ` translate(${q(box.w)} 0) scale(-1 1)` : ''
  return { transform: `${flip} translate(${q(tx)} ${q(ty)}) scale(${q(s * 100) / 100})`.trim(), scale: s, ground: box.h - box.pad, flip: fig.flip }
}
