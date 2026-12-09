import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import satori from 'satori'
import sharp from 'sharp'

const W = 1200
const H = 630
const MW = 640
const MH = 400
const BLOG = 'src/content/blog'

interface Cover {
  bg: [string, string, string]
  art: string
}

const star = (x: number, y: number, s: number, fill: string, opacity = 1) =>
  `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z" fill="${fill}" opacity="${opacity}"/>`
const dot = (cx: number, cy: number, r: number, fill: string, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`
const pill = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${extra}/>`
const path = (d: string, stroke: string, width: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`

const COVERS: Record<string, Cover> = {
  'better-technical-decisions-ai-era': {
    bg: ['#1e1b4b', '#6d28d9', '#db2777'],
    art: [
      path('M90 200 C160 200 160 110 230 110', '#ffffff', 5, 'opacity="0.35"'),
      path('M90 200 C160 200 160 290 230 290', '#ffffff', 5, 'opacity="0.35"'),
      path('M230 200 C300 200 300 260 380 260', '#ffffff', 5, 'opacity="0.35"'),
      path('M230 110 L330 110', '#ffffff', 5, 'opacity="0.2" stroke-dasharray="2 14"'),
      path('M230 290 L330 290', '#ffffff', 5, 'opacity="0.2" stroke-dasharray="2 14"'),
      path('M380 260 L480 260', '#ffffff', 5, 'opacity="0.2" stroke-dasharray="2 14"'),
      path('M90 200 L230 200 C300 200 300 150 380 150 L530 150', '#fbbf24', 9),
      dot(530, 150, 44, '#fbbf24', 'opacity="0.22"'),
      dot(90, 200, 14, '#ffffff'),
      dot(230, 110, 10, '#ffffff', 'opacity="0.7"'),
      dot(230, 200, 13, '#ffffff'),
      dot(230, 290, 10, '#ffffff', 'opacity="0.7"'),
      dot(380, 150, 13, '#ffffff'),
      dot(380, 260, 10, '#ffffff', 'opacity="0.7"'),
      dot(530, 150, 24, '#fbbf24'),
      dot(530, 150, 9, '#1e1b4b'),
      star(470, 70, 22, '#ffffff'),
      star(150, 320, 14, '#f9a8d4'),
      star(580, 290, 12, '#fde68a'),
    ].join(''),
  },
  'dont-make-it-original': {
    bg: ['#f97316', '#f43f5e', '#a855f7'],
    art: [
      dot(250, 160, 110, '#facc15', 'opacity="0.9"'),
      dot(390, 160, 110, '#22d3ee', 'opacity="0.75"'),
      dot(320, 270, 110, '#f0abfc', 'opacity="0.75"'),
      `<circle cx="345" cy="185" r="110" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>`,
      dot(320, 200, 14, '#ffffff'),
      star(130, 80, 18, '#ffffff'),
      star(530, 330, 14, '#ffffff', 0.85),
      star(540, 70, 10, '#fef08a'),
    ].join(''),
  },
  'from-visual-to-cli-openclaw-experience': {
    bg: ['#042f2e', '#0f766e', '#2dd4bf'],
    art: [
      `<rect x="70" y="60" width="440" height="290" rx="24" fill="#0b1220"/>`,
      `<path d="M70 84 Q70 60 94 60 L486 60 Q510 60 510 84 L510 104 L70 104 Z" fill="#1e293b"/>`,
      dot(102, 82, 8, '#f87171'),
      dot(128, 82, 8, '#facc15'),
      dot(154, 82, 8, '#4ade80'),
      path('M106 140 L126 156 L106 172', '#5eead4', 6),
      pill(144, 148, 110, 16, '#f472b6'),
      pill(264, 148, 70, 16, '#fde047'),
      pill(106, 196, 80, 14, '#60a5fa'),
      pill(196, 196, 170, 14, '#334155'),
      pill(106, 226, 150, 14, '#334155'),
      pill(266, 226, 90, 14, '#a78bfa'),
      pill(106, 256, 120, 14, '#334155'),
      path('M106 300 L126 316 L106 332', '#5eead4', 6),
      `<rect x="144" y="302" width="18" height="28" rx="3" fill="#fb7185"/>`,
      `<g transform="translate(468 118) rotate(-24) scale(0.78)">
        <path d="M0 0 C30 -70 140 -70 160 -10 C120 -24 90 -14 76 14 C50 14 20 10 0 0 Z" fill="#fb7185"/>
        <path d="M0 0 C24 52 110 64 150 28 C110 34 86 30 72 18 C46 22 20 14 0 0 Z" fill="#e11d48"/>
        <circle cx="-6" cy="2" r="26" fill="#fb7185"/>
        <circle cx="96" cy="-40" r="7" fill="#ffffff" opacity="0.7"/>
      </g>`,
    ].join(''),
  },
  'git-commit-message-convention': {
    bg: ['#7c2d12', '#ea580c', '#facc15'],
    art: [
      path('M40 260 L600 260', '#ffffff', 8),
      path('M150 260 C200 260 200 150 260 150 L380 150 C430 150 430 260 480 260', '#22d3ee', 8),
      path('M300 260 C330 260 330 340 370 340 L440 340', '#f0abfc', 8),
      ...[90, 150, 300, 480].map((x) => dot(x, 260, 15, '#1c1917', 'stroke="#ffffff" stroke-width="6"')),
      ...[260, 380].map((x) => dot(x, 150, 15, '#1c1917', 'stroke="#22d3ee" stroke-width="6"')),
      dot(440, 340, 15, '#1c1917', 'stroke="#f0abfc" stroke-width="6"'),
      dot(570, 260, 30, '#ffffff', 'opacity="0.3"'),
      dot(570, 260, 20, '#fef08a'),
      `<path d="M206 52 L340 52 Q352 52 352 64 L352 96 Q352 108 340 108 L206 108 L186 80 Z" fill="#ffffff"/>`,
      dot(206, 80, 6, '#ea580c'),
      pill(222, 70, 46, 20, '#16a34a'),
      pill(276, 70, 60, 20, '#1c1917', 'opacity="0.25"'),
      path('M260 108 L260 132', '#ffffff', 4),
    ].join(''),
  },
  'hardening-react-native': {
    bg: ['#020617', '#1e3a8a', '#0ea5e9'],
    art: [
      `<g transform="translate(320 200)" fill="none" stroke="#61dafb" stroke-width="5" opacity="0.55">
        <ellipse rx="210" ry="74"/>
        <ellipse rx="210" ry="74" transform="rotate(60)"/>
        <ellipse rx="210" ry="74" transform="rotate(-60)"/>
      </g>`,
      `<rect x="232" y="40" width="176" height="320" rx="34" fill="#0f172a" stroke="#38bdf8" stroke-width="5"/>`,
      pill(292, 58, 56, 10, '#334155'),
      `<defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>`,
      `<path d="M320 120 L380 144 L380 204 C380 250 352 276 320 292 C288 276 260 250 260 204 L260 144 Z" fill="url(#sh)"/>`,
      path('M292 206 L314 228 L352 184', '#ffffff', 10),
      dot(320, 200, 10, '#61dafb', 'opacity="0"'),
      star(100, 90, 14, '#e0f2fe'),
      star(560, 320, 12, '#e0f2fe', 0.8),
    ].join(''),
  },
  'integrate-github-with-jira': {
    bg: ['#1e1b4b', '#4338ca', '#06b6d4'],
    art: [
      `<defs><linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>`,
      `<rect x="40" y="90" width="210" height="220" rx="30" fill="#0d1117"/>`,
      path('M110 140 L110 260', '#ffffff', 7),
      path('M110 175 C110 215 180 200 180 240', '#a78bfa', 7),
      dot(110, 140, 13, '#0d1117', 'stroke="#4ade80" stroke-width="6"'),
      dot(110, 260, 13, '#0d1117', 'stroke="#ffffff" stroke-width="6"'),
      dot(180, 248, 13, '#0d1117', 'stroke="#a78bfa" stroke-width="6"'),
      `<rect x="390" y="90" width="210" height="220" rx="30" fill="#ffffff"/>`,
      pill(420, 125, 80, 22, '#2563eb'),
      pill(420, 166, 150, 14, '#cbd5e1'),
      pill(420, 192, 120, 14, '#cbd5e1'),
      pill(420, 218, 135, 14, '#cbd5e1'),
      `<rect x="420" y="254" width="26" height="26" rx="7" fill="#22c55e"/>`,
      path('M427 267 L432 273 L440 261', '#ffffff', 4),
      pill(456, 260, 90, 14, '#e2e8f0'),
      `<rect x="250" y="192" width="140" height="16" rx="8" fill="url(#ln)"/>`,
      dot(320, 200, 36, '#fbbf24'),
      `<g fill="none" stroke="#1e1b4b" stroke-width="6" stroke-linecap="round">
        <rect x="296" y="191" width="28" height="18" rx="9"/>
        <rect x="316" y="191" width="28" height="18" rx="9"/>
      </g>`,
    ].join(''),
  },
  'partial-response-for-better-ux': {
    bg: ['#14532d', '#16a34a', '#a3e635'],
    art: [
      `<defs>
        <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f97316"/><stop offset="1" stop-color="#ec4899"/></linearGradient>
        <linearGradient id="shim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e5e7eb"/><stop offset="0.5" stop-color="#f9fafb"/><stop offset="1" stop-color="#e5e7eb"/></linearGradient>
      </defs>`,
      `<rect x="150" y="30" width="340" height="340" rx="28" fill="#ffffff"/>`,
      `<rect x="174" y="54" width="292" height="120" rx="16" fill="url(#hero)"/>`,
      dot(220, 100, 18, '#ffffff', 'opacity="0.85"'),
      pill(174, 194, 200, 18, '#111827'),
      pill(174, 224, 140, 14, '#6b7280'),
      pill(174, 262, 292, 16, 'url(#shim)'),
      pill(174, 290, 230, 16, 'url(#shim)'),
      pill(174, 318, 260, 16, 'url(#shim)'),
      `<rect x="174" y="346" width="292" height="6" rx="3" fill="#e5e7eb"/>`,
      `<rect x="174" y="346" width="180" height="6" rx="3" fill="#16a34a"/>`,
      dot(480, 50, 42, '#fde047'),
      `<path d="M488 22 L462 56 L482 56 L472 80 L500 44 L480 44 Z" fill="#14532d"/>`,
    ].join(''),
  },
  'testing-linkedin-content-credentials': {
    bg: ['#831843', '#db2777', '#f59e0b'],
    art: [
      `<defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#c4b5fd"/></linearGradient>
        <clipPath id="ph"><rect x="96" y="76" width="288" height="200" rx="10"/></clipPath>
      </defs>`,
      `<g transform="rotate(-4 240 200)">
        <rect x="76" y="56" width="328" height="290" rx="18" fill="#ffffff"/>
        <g clip-path="url(#ph)">
          <rect x="96" y="76" width="288" height="200" fill="url(#sky)"/>
          <circle cx="310" cy="130" r="30" fill="#fde047"/>
          <path d="M96 276 L190 170 L250 230 L300 180 L384 276 Z" fill="#7c3aed"/>
          <path d="M96 276 L160 220 L230 276 Z" fill="#4c1d95"/>
        </g>
        <rect x="96" y="296" width="150" height="14" rx="7" fill="#e5e7eb"/>
      </g>`,
      dot(396, 70, 40, '#111827', 'stroke="#ffffff" stroke-width="5"'),
      path('M392 56 C374 56 374 84 392 84', '#ffffff', 6),
      path('M404 84 L404 64 C404 58 412 56 418 58', '#ffffff', 6),
      `<g transform="rotate(8 520 200)">`,
      pill(450, 150, 120, 18, '#ffffff', 'opacity="0.95"'),
      pill(470, 190, 100, 18, '#ffffff', 'opacity="0.7"'),
      pill(490, 230, 90, 18, '#ffffff', 'opacity="0.45"'),
      pill(510, 270, 70, 18, '#ffffff', 'opacity="0.22"'),
      `</g>`,
      star(560, 90, 14, '#fef3c7'),
    ].join(''),
  },
}

const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

const background = ([a, b, c]: Cover['bg']) =>
  uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}"/><stop offset="0.55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>
      </linearGradient>
      <radialGradient id="glow" cx="0.5" cy="0.45" r="0.45">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
        <circle cx="14" cy="14" r="1.4" fill="#ffffff" fill-opacity="0.14"/>
      </pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect width="${W}" height="${H}" fill="url(#dots)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
  </svg>`)

const art = (body: string) =>
  uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${MW}" height="${MH}" viewBox="0 0 ${MW} ${MH}">${body}</svg>`)

type El = { type: string; props: Record<string, unknown> }
const el = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): El => ({
  type,
  props: { style, children, ...extra },
})

async function main() {
  const fonts = [
    { name: 'Geist', data: await readFile('src/assets/og/Geist-SemiBold.ttf'), weight: 600 as const, style: 'normal' as const },
  ]

  for (const [slug, cover] of Object.entries(COVERS)) {
    const dir = join(BLOG, slug)
    const tree = el(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: W,
        height: H,
        position: 'relative',
        fontFamily: 'Geist',
      },
      [
        el('img', { position: 'absolute', top: 0, left: 0, width: W, height: H }, undefined, { src: background(cover.bg), width: W, height: H }),
        el('img', { position: 'relative', width: MW, height: MH }, undefined, { src: art(cover.art), width: MW, height: MH }),
      ],
    )

    const svg = await satori(tree as never, { width: W, height: H, fonts })
    const out = await sharp(Buffer.from(svg)).webp({ quality: 88 }).toBuffer()
    await writeFile(join(dir, 'cover.webp'), out)
    console.log(`${slug}: ${(out.length / 1024).toFixed(1)} KB`)
  }
}

await main()
