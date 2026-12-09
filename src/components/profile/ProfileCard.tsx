import { ArrowUpRight, Camera, Mail, MessageCircle } from 'lucide-react'
import * as React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import BirdsField from '@/components/profile/BirdsField'

export interface ProfileLink {
  kind: 'mail' | 'linkedin' | 'github' | 'photo' | 'chat'
  label: string
  href: string
}

export interface RoleLink {
  /** Text inside `role` to turn into a link, e.g. "ZOG" */
  text: string
  href: string
}

interface Props {
  name: string
  role: string
  roleLinks?: RoleLink[]
  location?: string
  timeZone?: string
  avatar: string
  links: ProfileLink[]
}

// Splits the role line so each matching text becomes a link. Text without a match stays plain.
function renderRole(role: string, roleLinks: RoleLink[]) {
  if (roleLinks.length === 0) return role
  const pattern = new RegExp(
    `(${roleLinks.map((l) => l.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  )
  return role.split(pattern).map((part) => {
    const link = roleLinks.find((l) => l.text === part)
    return link ? (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 decoration-muted-foreground/60 hover:decoration-foreground"
      >
        {part}
      </a>
    ) : (
      <React.Fragment key={`t:${part}`}>{part}</React.Fragment>
    )
  })
}

const LABELS = {
  mail: 'Email',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  photo: 'Photos',
  chat: 'Chat',
} as const

function localTime(timeZone: string) {
  const now = new Date()
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
  }).format(now)
  const offset =
    new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
      .formatToParts(now)
      .find((p) => p.type === 'timeZoneName')
      ?.value.replace('GMT', 'UTC') ?? ''
  return `${time} ${offset}`
}

const ICONS = {
  mail: Mail,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  photo: Camera,
  chat: MessageCircle,
} as const

// A static profile card on the same glass surface as the Wakatime card: no flip, no tilt.
// The only hover flourish is the glint that travels once around the border (.glint in global.css).
export default function ProfileCard({
  name,
  role,
  roleLinks = [],
  location,
  timeZone,
  avatar,
  links,
}: Props) {
  const [time, setTime] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!timeZone) return
    const tick = () => setTime(localTime(timeZone))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return (
    <section
      className="glass-card glint backdrop-blur-md shadow-1 overflow-hidden relative isolate h-80 sm:h-auto sm:min-h-72 rounded-xl border-1 p-4 sm:p-6 flex flex-col"
      aria-label={`${name}, profile`}
    >
      <div className="relative z-10 flex items-stretch gap-4">
        <img
          src={avatar}
          alt={name}
          width={80}
          height={80}
          decoding="async"
          fetchPriority="high"
          className="size-16 sm:size-20 shrink-0 rounded-lg object-cover bg-secondary/40"
        />
        <div className="min-w-0 flex flex-col justify-between">
          <h1 className="flex items-center gap-2 font-title text-2xl max-sm:leading-tight sm:text-display-sm text-foreground">
            {name}
            <img
              src="/assets/checklist_10629607.png"
              alt="Verified"
              title="Verified"
              width="512"
              height="512"
              className="inline-block size-5 shrink-0 select-none"
              draggable={false}
            />
          </h1>
          <p className="text-sm font-medium text-foreground sm:text-base">
            {renderRole(role, roleLinks)}
          </p>
          {location && (
            <p
              className="flex min-w-0 items-center gap-1 font-mono text-xs text-muted-foreground"
              title={location}
            >
              <span className="truncate">
                {timeZone && (
                  <>
                    <time className="tabular-nums" suppressHydrationWarning>
                      {time ?? localTime(timeZone).replace(/^\d\d:\d\d/, '--:--')}
                    </time>
                    {' · '}
                  </>
                )}
                {location}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="relative z-10 my-3 h-px bg-border" />

      <ul className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-3">
        {links.map((link) => {
          const Icon = ICONS[link.kind]
          const internal = link.kind === 'mail' || link.kind === 'chat'
          return (
            <li key={link.href} className="group/link relative flex min-w-0">
              <a
                href={link.href}
                target={internal ? undefined : '_blank'}
                rel={internal ? undefined : 'noreferrer noopener'}
                title={link.label}
                className="flex min-w-0 flex-1 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-foreground/80 transition-colors group-hover/link:bg-primary group-hover/link:text-primary-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {LABELS[link.kind]}
                    {!internal && (
                      <ArrowUpRight
                        className="size-3 shrink-0 opacity-0 transition-opacity group-hover/link:opacity-100"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="truncate text-sm text-foreground/80 transition-colors group-hover/link:text-foreground">
                    {link.label}
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>

      <div className="relative -mx-4 -mb-4 mt-3 min-h-0 flex-1 sm:-mx-6 sm:-mb-6" aria-hidden="true">
        <BirdsField className="absolute inset-0 size-full mask-t-from-[60%]" />
      </div>
    </section>
  )
}
