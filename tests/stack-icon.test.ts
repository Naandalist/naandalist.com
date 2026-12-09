import { describe, it, expect } from 'bun:test'
import { readdirSync } from 'node:fs'
import { SKILL_SPRITE } from '@/lib/skill-sprite'

const read = (p: string) => Bun.file(p).text()

describe('stack icons', () => {
  it('paints tiles with CSS so themed icons are not two img tags', async () => {
    const icon = await read('src/components/features/StackIcon.tsx')
    expect(icon).not.toMatch(/<img[\s>]/)
    expect(icon).toContain('skill-sprite')
    const css = await read('src/assets/skills/sprite.css')
    expect(css).toContain("url('./sprite-light.svg')")
    expect(css).toMatch(/\.dark \.skill-sprite \{\s*background-image: url\('\.\/sprite-dark\.svg'\)/)
    expect(icon).toContain('aria-hidden="true"')
  })

  it('renders one icon per cell, not a mobile copy and a desktop copy', async () => {
    const slider = await read('src/components/features/TechStackSlider.tsx')
    expect(slider).not.toMatch(/StackIcon[^>]*sm:hidden/)
    expect(slider).not.toMatch(/StackIcon[^>]*hidden sm:flex/)
    expect(slider.match(/<StackIcon /g)?.length).toBe(1)
  })

  it('has a sprite tile for every icon file, so the sprite is rebuilt after icons change', () => {
    const names = [
      ...new Set(
        readdirSync('public/static/skills')
          .filter((f) => f.endsWith('.svg'))
          .map((f) => f.replace(/(-light|-dark)?\.svg$/, '')),
      ),
    ].sort()
    expect([...SKILL_SPRITE.names] as string[]).toEqual(names)
    expect(SKILL_SPRITE.cols * SKILL_SPRITE.rows).toBeGreaterThanOrEqual(names.length)
  })
})
