import '@/assets/skills/sprite.css'
import { SKILL_SPRITE } from '@/lib/skill-sprite'
import { cn } from '@/lib/utils'

// Colored icons from github.com/tandpfun/skill-icons (MIT), stored in public/static/skills.
// skill-icons has no Odoo or AI icons. odoo-*.svg and neon-*.svg are drawn in-house; grokbot, codex, claude, kimi, deepseek and
// huggingface wrap marks from github.com/lobehub/lobe-icons (MIT) in the same tile style.
const INDEX = new Map<string, number>(SKILL_SPRITE.names.map((n, i) => [n, i]))

interface StackIconProps {
  name: string
  className?: string
  /** Classes for the image itself, for example a size other than the default size-8. */
  imgClassName?: string
}

/** One painted tile. Light/dark swap via CSS so themed icons are not two images in the DOM. */
export function StackIcon({ name, className, imgClassName }: StackIconProps) {
  const index = INDEX.get(name)
  if (index === undefined) return null
  const { cols, rows } = SKILL_SPRITE
  const col = index % cols
  const row = Math.floor(index / cols)
  return (
    <span className={cn('items-center justify-center', className)} aria-hidden="true">
      <span
        className={cn('skill-sprite inline-block size-8', imgClassName)}
        style={{
          backgroundPosition: `${+((col / (cols - 1)) * 100).toFixed(2)}% ${+((row / (rows - 1)) * 100).toFixed(2)}%`,
        }}
      />
    </span>
  )
}
