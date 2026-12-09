import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const DIR = 'public/static/projects'
const WIDTHS = [640, 1080]

const covers = readdirSync(DIR).filter((f) => f.endsWith('.webp') && !/-\d+\.webp$/.test(f))
for (const file of covers) {
  for (const width of WIDTHS) {
    const out = join(DIR, file.replace(/\.webp$/, `-${width}.webp`))
    await sharp(join(DIR, file)).resize({ width }).webp({ quality: 72, effort: 6 }).toFile(out)
  }
}
console.log(`${covers.length} covers, widths ${WIDTHS.join(', ')}`)
