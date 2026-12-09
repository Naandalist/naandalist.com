import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'public/static/skills'
const OUT = 'src/assets/skills'
const TILE = 256
const COLS = 12

const files = new Set(readdirSync(SRC).filter((f) => f.endsWith('.svg')))
const names = [...new Set([...files].map((f) => f.replace(/(-light|-dark)?\.svg$/, '')))].sort()
const rows = Math.ceil(names.length / COLS)

function fileFor(name: string, theme: 'light' | 'dark') {
  const themed = `${name}-${theme}.svg`
  return files.has(themed) ? themed : `${name}.svg`
}

function tile(name: string, theme: 'light' | 'dark', index: number) {
  const prefix = `${name}-${theme}-`
  let svg = readFileSync(join(SRC, fileFor(name, theme)), 'utf8')
    .replace(/<\?xml[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim()
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    svg = svg
      .replace(new RegExp(`\\bid="${esc}"`, 'g'), `id="${prefix}${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${prefix}${id})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}${id}"`)
  }
  const x = (index % COLS) * TILE
  const y = Math.floor(index / COLS) * TILE
  return svg.replace(/^<svg\b([^>]*)>/, (_, attrs: string) => {
    const kept = attrs
      .replace(/\s(width|height|x|y)="[^"]*"/g, '')
      .replace(/\sxmlns(:xlink)?="[^"]*"/g, '')
    return `<svg${kept} x="${x}" y="${y}" width="${TILE}" height="${TILE}">`
  })
}

function sheet(theme: 'light' | 'dark') {
  const body = names.map((name, i) => tile(name, theme, i)).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${COLS * TILE}" height="${rows * TILE}" viewBox="0 0 ${COLS * TILE} ${rows * TILE}">${body}</svg>\n`
}

mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, 'sprite-light.svg'), sheet('light'))
writeFileSync(join(OUT, 'sprite-dark.svg'), sheet('dark'))
writeFileSync(
  join(OUT, 'sprite.css'),
  `.skill-sprite {\n  background-image: url('./sprite-light.svg');\n  background-size: ${COLS * 100}% ${rows * 100}%;\n  background-repeat: no-repeat;\n}\n.dark .skill-sprite {\n  background-image: url('./sprite-dark.svg');\n}\n`,
)
writeFileSync(
  'src/lib/skill-sprite.ts',
  `export const SKILL_SPRITE = {\n  cols: ${COLS},\n  rows: ${rows},\n  names: ${JSON.stringify(names)},\n} as const\n`,
)
console.log(`${names.length} icons, ${COLS}x${rows} grid`)
