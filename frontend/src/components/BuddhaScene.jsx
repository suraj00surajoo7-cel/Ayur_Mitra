import { useFirstImage } from '../lib/useImage'
import { useMemo, useState } from 'react'

/**
 * Hero background: a tranquil seated Buddha statue in a lush green garden, drawn as a
 * resolution-independent SVG (sharp on any screen). If you drop a photograph at
 *   frontend/public/images/hero-buddha.jpg
 * it is used automatically instead (the SVG stays as the fallback).
 */
const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647
const GREENS = ['#1f3d2b', '#2a4d34', '#36653c', '#427a45', '#5a9457', '#76ae6a', '#9bc686']

function Foliage({ seed, x0, x1, y0, y1, n, scale = 1, shades = GREENS, blur = 0, opacity = 1 }) {
  const leaves = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: n }, () => ({
      x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0), rx: (14 + r() * 26) * scale, ry: (36 + r() * 60) * scale,
      rot: r() * 360, c: shades[Math.floor(r() * shades.length)],
    }))
  }, [seed, x0, x1, y0, y1, n, scale, shades])
  return (
    <g style={blur ? { filter: `blur(${blur}px)` } : undefined} opacity={opacity}>
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(0)} ${l.y.toFixed(0)}) rotate(${l.rot.toFixed(0)})`}>
          <path d={`M0 ${-l.ry}C${l.rx * 1.3} ${-l.ry * 0.4} ${l.rx * 1.1} ${l.ry * 0.5} 0 ${l.ry}C${-l.rx * 1.1} ${l.ry * 0.5} ${-l.rx * 1.3} ${-l.ry * 0.4} 0 ${-l.ry}z`} fill={l.c} />
          <path d={`M0 ${-l.ry * 0.9}V${l.ry * 0.9}`} stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
        </g>
      ))}
    </g>
  )
}

function Buddha() {
  // local coordinates 0..400 × 0..520, seated in meditation (dhyana mudra) on a lotus
  const curls = useMemo(() => {
    const out = []
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9 - row * 2; i++) {
      const a = Math.PI + ((i + 0.5) / (9 - row * 2)) * Math.PI
      out.push([200 + Math.cos(a) * (44 - row * 9), 114 + Math.sin(a) * (52 - row * 13)])
    }
    return out
  }, [])
  const petals = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
  return (
    <g>
      <defs>
        <linearGradient id="stone" x1="0" x2="1" y1="0" y2="0.3">
          <stop offset="0" stopColor="#f2e8cc" /><stop offset=".55" stopColor="#cdbd93" /><stop offset="1" stopColor="#8f7f58" />
        </linearGradient>
        <linearGradient id="robe" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e6c777" /><stop offset="1" stopColor="#a97f2d" />
        </linearGradient>
        <linearGradient id="lotus" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6d9e0" /><stop offset="1" stopColor="#d79ab0" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6cf" stopOpacity=".95" /><stop offset=".55" stopColor="#f6dd8e" stopOpacity=".45" /><stop offset="1" stopColor="#f6dd8e" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* aura + halo ring */}
      <circle cx="200" cy="130" r="210" fill="url(#halo)" className="animate-breathe" style={{ transformOrigin: '200px 130px' }} />
      <circle cx="200" cy="120" r="98" fill="none" stroke="#f1cf72" strokeOpacity=".7" strokeWidth="3" />
      <circle cx="200" cy="120" r="108" fill="none" stroke="#f1cf72" strokeOpacity=".3" strokeWidth="2" />
      {/* lotus pedestal */}
      <g>
        {petals.map((p) => (
          <path key={p} transform={`translate(${200 + p * 31} ${452 + Math.abs(p) * 5}) rotate(${p * 9})`}
            d="M0 -34C18 -22 20 8 0 28C-20 8 -18 -22 0 -34z" fill="url(#lotus)" stroke="#c4809a" strokeOpacity=".5" />
        ))}
        <rect x="40" y="466" width="320" height="26" rx="13" fill="#7a6a47" />
        <rect x="58" y="486" width="284" height="14" rx="7" fill="#5e5136" />
      </g>
      {/* crossed legs */}
      <path d="M44 372C90 322 310 322 356 372C384 404 346 446 290 448C240 436 160 436 110 448C54 446 16 404 44 372z" fill="url(#stone)" />
      <path d="M98 410C150 392 250 392 302 410" stroke="#8f7f58" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="96" cy="408" rx="30" ry="20" fill="#e6d9b4" opacity=".6" />
      <ellipse cx="306" cy="408" rx="30" ry="20" fill="#bfae82" opacity=".6" />
      {/* torso & robe */}
      <path d="M118 205C150 186 250 186 282 205C304 244 310 300 304 356C250 372 150 372 96 356C90 300 96 244 118 205z" fill="url(#stone)" />
      <path d="M122 208C170 224 230 262 296 330L304 356C250 372 150 372 96 356C92 300 100 244 122 208z" fill="url(#robe)" opacity=".92" />
      <path d="M150 232C190 262 240 300 288 338" stroke="#7a5a1b" strokeOpacity=".35" strokeWidth="3" fill="none" />
      <path d="M130 270C170 290 220 322 270 352" stroke="#7a5a1b" strokeOpacity=".28" strokeWidth="3" fill="none" />
      {/* arms and hands (dhyana mudra) */}
      <path d="M118 208C86 262 84 326 132 366" stroke="url(#stone)" strokeWidth="34" strokeLinecap="round" fill="none" />
      <path d="M282 208C314 262 316 326 268 366" stroke="url(#stone)" strokeWidth="34" strokeLinecap="round" fill="none" />
      <ellipse cx="200" cy="364" rx="62" ry="20" fill="#e2d4ab" />
      <ellipse cx="200" cy="360" rx="46" ry="12" fill="#cdbd93" />
      <path d="M160 362h80" stroke="#8f7f58" strokeOpacity=".5" strokeWidth="2" />
      {/* neck, head, ears */}
      <rect x="183" y="160" width="34" height="34" rx="10" fill="#cdbd93" />
      <ellipse cx="148" cy="128" rx="9" ry="30" fill="#d9caa0" />
      <ellipse cx="252" cy="128" rx="9" ry="30" fill="#bfae82" />
      <ellipse cx="200" cy="116" rx="50" ry="58" fill="url(#stone)" />
      {/* hair curls and ushnisha */}
      <circle cx="200" cy="54" r="22" fill="#6b6040" />
      <circle cx="200" cy="44" r="7" fill="#f1cf72" />
      <path d="M150 104C152 66 248 66 250 104C238 84 162 84 150 104z" fill="#6b6040" />
      {curls.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.4" fill="#5a5035" />)}
      {/* face */}
      <path d="M170 118q10 7 20 0M210 118q10 7 20 0" stroke="#5a4a2a" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M200 120v22q-5 4 0 4" stroke="#a89868" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M184 156q16 9 32 0" stroke="#8a5a45" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <circle cx="200" cy="100" r="3" fill="#8a5a45" />
      <path d="M165 108q35-14 70 0" stroke="#5a4a2a" strokeWidth="2" strokeOpacity=".6" fill="none" />
    </g>
  )
}

export default function BuddhaScene({ compact = false }) {
  // your own photo: images/home-bg.jpg (or hero-buddha.jpg); otherwise the built-in illustration
  const homeBg = useFirstImage('home-bg')           // both hooks always run (hook order must not change)
  const heroBuddha = useFirstImage('hero-buddha')
  const photo = homeBg || heroBuddha
  const viewBox = compact ? '650 0 800 900' : '0 0 1600 900'
  return (
    <div className="absolute inset-0 overflow-hidden bg-forest-900" aria-hidden="true">
      {photo && <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: compact ? '68% center' : 'center' }} />}
      {photo && <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/5 to-black/50" />}
      {photo && <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent md:from-black/45 md:via-transparent" />}
      <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 h-full w-full ${photo ? 'hidden' : ''}`}>
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f6efc9" /><stop offset=".35" stopColor="#cfe3b0" /><stop offset=".7" stopColor="#7fae6e" /><stop offset="1" stopColor="#1f3d2b" />
          </linearGradient>
          <radialGradient id="sun" cx="68%" cy="26%" r="45%">
            <stop offset="0" stopColor="#fffbe0" stopOpacity=".95" /><stop offset=".4" stopColor="#fff0a8" stopOpacity=".4" /><stop offset="1" stopColor="#fff0a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mist" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#e9f3dc" stopOpacity=".55" /></linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#sky)" />
        <rect width="1600" height="900" fill="url(#sun)" />
        {/* distant hills */}
        <path d="M0 520C200 430 360 470 560 430C760 390 960 470 1180 420C1360 380 1500 440 1600 410V900H0z" fill="#8fbf86" opacity=".55" />
        <path d="M0 590C220 520 420 560 640 520C860 480 1080 560 1300 520C1440 500 1540 530 1600 520V900H0z" fill="#5a9457" opacity=".7" />
        <rect y="430" width="1600" height="260" fill="url(#mist)" />
        {/* trees behind the statue */}
        <Foliage seed={7} x0={700} x1={1500} y0={120} y1={420} n={30} scale={0.9} shades={['#427a45', '#5a9457', '#76ae6a', '#9bc686']} opacity=".6" />
        {/* ground, then the statue sitting on it, then ferns */}
        <path d="M0 760C260 720 520 740 800 724C1080 708 1340 736 1600 716V900H0z" fill="#2a4d34" />
        <path d="M0 820C300 790 600 812 900 796C1200 780 1420 804 1600 790V900H0z" fill="#1f3d2b" />
        <g transform="translate(1010 262) scale(1.18)"><Buddha /></g>
        <Foliage seed={11} x0={560} x1={1560} y0={740} y1={800} n={34} scale={0.75} shades={['#36653c', '#427a45', '#5a9457', '#76ae6a']} />
        {/* framing foliage */}
        <Foliage seed={3} x0={-60} x1={380} y0={0} y1={560} n={46} scale={1.5} shades={GREENS} />
        <Foliage seed={5} x0={1380} x1={1700} y0={-40} y1={300} n={26} scale={1.4} shades={GREENS} />
        <Foliage seed={9} x0={300} x1={1300} y0={-80} y1={20} n={22} scale={1.2} shades={GREENS} />
        <Foliage seed={13} x0={-80} x1={300} y0={600} y1={920} n={36} scale={1.9} shades={['#1f3d2b', '#2a4d34', '#36653c']} />
        <Foliage seed={17} x0={1300} x1={1700} y0={620} y1={940} n={30} scale={1.9} shades={['#1f3d2b', '#2a4d34', '#36653c']} />
        {/* soft light bokeh */}
        {[[1180, 180, 40], [980, 120, 22], [1450, 180, 34], [760, 260, 18]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fffbe0" opacity=".35" className="animate-breathe" style={{ animationDelay: `${i * 1.3}s`, transformOrigin: `${x}px ${y}px` }} />
        ))}
      </svg>
      {/* readability gradients */}
      {!photo && <div className="absolute inset-0 bg-gradient-to-b from-forest-950/55 via-forest-900/15 to-forest-950/70" />}
      {!photo && <div className="absolute inset-0 bg-gradient-to-r from-forest-950/55 via-transparent to-transparent md:from-forest-950/45" />}
    </div>
  )
}
