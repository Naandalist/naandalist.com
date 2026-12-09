export type Site = {
  TITLE: string
  DESCRIPTION: string
  EMAIL: string
  NUM_POSTS_ON_HOMEPAGE: number
  NUM_PACKAGES_ON_HOMEPAGE: number
  POSTS_PER_PAGE: number
  SITEURL: string
}

export type Link = {
  href: string
  label: string
}

export const SITE: Site = {
  TITLE: 'Listiananda Apriliawan',
  DESCRIPTION:
    'Listiananda Apriliawan, fullstack developer building web and mobile apps with React Native, Next.js, and TypeScript, plus Django and Odoo backends.',
  EMAIL: 'dev@naandalist.com',
  NUM_POSTS_ON_HOMEPAGE: 6,
  NUM_PACKAGES_ON_HOMEPAGE: 6,
  POSTS_PER_PAGE: 7,
  SITEURL: 'https://naandalist.com',
}

export const NAV_LINKS: Link[] = [
  { href: '/about/', label: 'about' },
  { href: '/blog/', label: 'blog' },
  { href: '/npmjs/', label: 'packages' },
  { href: '/chat/', label: 'chat' },
  { href: '/contact/', label: 'contact' },
]

export const SOCIAL_LINKS: Link[] = [
  { href: 'dev@naandalist.com', label: 'Email' },
  { href: '/rss.xml', label: 'RSS' },
]

// Chatbot example messages
import { Computer, Gamepad, GraduationCap } from 'lucide-react'

export const EXAMPLE_MESSAGES = [
  {
    heading: 'Hobbies',
    message: 'What do you do for fun?',
    icon: Gamepad,
  },
  {
    heading: 'Background',
    message: 'What did you study?',
    icon: GraduationCap,
  },
  {
    heading: 'Skills',
    message: "What is a skill you're proud of?",
    icon: Computer,
  },
] as const
