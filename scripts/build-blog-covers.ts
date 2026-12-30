import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const W = 1200
const H = 630
const BLOG = 'src/content/blog'

interface Cover {
  photo: string
  page: string
  author: string
  position?: 'top' | 'bottom'
}

const COVERS: Record<string, Cover> = {
  'better-technical-decisions-ai-era': {
    photo: 'photo-1652092178669-a024adf705d1',
    page: 'a-sign-post-with-a-few-signs-on-it-6_eES_wqYJM',
    author: 'filipstrueven',
    position: 'bottom',
  },
  'dont-make-it-original': {
    photo: 'photo-1606819717115-9159c900370b',
    page: 'woman-in-black-coat-standing-in-front-of-paintings-1xp5VxvyKL0',
    author: 'zalfaimani',
  },
  'from-visual-to-cli-openclaw-experience': {
    photo: 'photo-1640552435845-d65c23b75934',
    page: 'a-computer-screen-with-a-lot-of-data-on-it-MU8w72PzRow',
    author: 'lukash',
  },
  'git-commit-message-convention': {
    photo: 'photo-1556792189-55769c8dfbac',
    page: 'a-computer-screen-with-a-bunch-of-text-on-it-N135eczYTAs',
    author: 'maselkowski',
  },
  'hardening-react-native': {
    photo: 'photo-1614064849431-65b8359979f9',
    page: 'red-padlock-on-red-metal-chain-F_KCIRbsxAY',
    author: 'flyd2069',
  },
  'integrate-github-with-jira': {
    photo: 'photo-1611224885990-ab7363d1f2a9',
    page: 'sticky-notes-for-project-management-OXmym9cuaEY',
    author: 'edenconstantin0',
  },
  'partial-response-for-better-ux': {
    photo: 'photo-1607434472257-d9f8e57a643d',
    page: 'loading-bar-on-black-wall-jf1EomjlQi0',
    author: 'mike_van_den_bos',
  },
  'testing-linkedin-content-credentials': {
    photo: 'photo-1656164631610-f104326810c1',
    page: 'smartphone-displaying-linkedin-logo-LcIR5KhdKxw',
    author: 'dlxmedia',
  },
}

async function main() {
  for (const [slug, { photo, page, author, position = 'centre' }] of Object.entries(COVERS)) {
    const res = await fetch(`https://images.unsplash.com/${photo}?w=1600&q=90&fm=jpg`)
    if (!res.ok) throw new Error(`${slug}: ${res.status} for ${photo}`)

    const out = await sharp(Buffer.from(await res.arrayBuffer()))
      .resize(W, H, { fit: 'cover', position })
      .webp({ quality: 80 })
      .toBuffer()
    await writeFile(join(BLOG, slug, 'cover.webp'), out)
    console.log(`${slug}: ${(out.length / 1024).toFixed(1)} KB, @${author}, https://unsplash.com/photos/${page}`)
  }
}

await main()
