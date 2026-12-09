import { describe, expect, it } from 'bun:test'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { coverSrcSet } from '@/components/features/ProjectsShowcase'

describe('project covers', () => {
  it('ships a 640 and 1080 wide copy of every cover the srcset points to', () => {
    for (const dir of readdirSync('src/content/projects')) {
      const md = readFileSync(`src/content/projects/${dir}/index.md`, 'utf8')
      const asset = md.match(/^asset: '([^']+)'/m)?.[1]
      if (!asset?.startsWith('/static/projects/')) continue
      const set = coverSrcSet(asset)
      expect(set).toBeDefined()
      for (const url of set?.split(', ').map((s) => s.split(' ')[0]) ?? []) {
        expect(existsSync(`public${url}`)).toBe(true)
      }
    }
  })

  it('leaves videos and other paths without a srcset', () => {
    expect(coverSrcSet('/static/projects/demo.mp4')).toBeUndefined()
    expect(coverSrcSet('https://example.com/a.webp')).toBeUndefined()
  })
})
