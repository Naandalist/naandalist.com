/** schema.org JSON-LD for search engines. Everything is built from the content, so it never goes stale. */

export interface PersonInput {
  name: string
  url: string
  image?: string
  jobTitle?: string
  description?: string
  email?: string
  alternateName?: string
  sameAs?: (string | undefined)[]
}

const CONTEXT = 'https://schema.org'

/** Drops empty fields so the output only has what we know. */
const clean = <T extends Record<string, unknown>>(o: T): T =>
  Object.fromEntries(
    Object.entries(o).filter(
      ([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0),
    ),
  ) as T

export function personLd(p: PersonInput) {
  return clean({
    '@type': 'Person',
    '@id': `${p.url}#person`,
    name: p.name,
    alternateName: p.alternateName,
    url: p.url,
    image: p.image,
    jobTitle: p.jobTitle,
    description: p.description,
    email: p.email ? `mailto:${p.email}` : undefined,
    sameAs: p.sameAs?.filter((s): s is string => Boolean(s)),
  })
}

export function websiteLd({
  name,
  alternateName,
  url,
  description,
}: {
  name: string
  alternateName?: string[]
  url: string
  description?: string
}) {
  return {
    '@context': CONTEXT,
    ...clean({
      '@type': 'WebSite',
      '@id': `${url}#website`,
      name,
      alternateName,
      url,
      description,
      inLanguage: 'en',
    }),
  }
}

/** The About page. Google reads ProfilePage with a Person as its main entity. */
export function profilePageLd({
  url,
  person,
}: {
  url: string
  person: ReturnType<typeof personLd>
}) {
  return { '@context': CONTEXT, '@type': 'ProfilePage', url, mainEntity: person }
}

export function blogPostingLd(p: {
  url: string
  title: string
  description: string
  published: Date
  modified?: Date
  image?: string
  author: ReturnType<typeof personLd>
  tags?: string[]
}) {
  return {
    '@context': CONTEXT,
    ...clean({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      datePublished: p.published.toISOString(),
      dateModified: (p.modified ?? p.published).toISOString(),
      image: p.image,
      keywords: p.tags,
      author: p.author,
      publisher: p.author,
      mainEntityOfPage: { '@type': 'WebPage', '@id': p.url },
      inLanguage: 'en',
    }),
  }
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/** A listing page such as the blog or packages index. The items become an ItemList of links to each entry. */
export function collectionPageLd(p: {
  url: string
  name: string
  description: string
  items: { name: string; url: string }[]
  type?: 'CollectionPage' | 'Blog'
}) {
  return {
    '@context': CONTEXT,
    '@type': p.type ?? 'CollectionPage',
    name: p.name,
    description: p.description,
    url: p.url,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: p.items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: item.url,
      })),
    },
  }
}

/** A project case study. Dates come from frontmatter `updated` when git lastmod is not used here. */
export function creativeWorkLd(p: {
  url: string
  name: string
  description: string
  image?: string
  sameAs?: (string | undefined)[]
  modified?: Date
  author: ReturnType<typeof personLd>
}) {
  return {
    '@context': CONTEXT,
    ...clean({
      '@type': 'CreativeWork',
      name: p.name,
      description: p.description,
      url: p.url,
      image: p.image,
      dateModified: p.modified?.toISOString(),
      sameAs: p.sameAs?.filter((s): s is string => Boolean(s)),
      author: p.author,
      inLanguage: 'en',
    }),
  }
}

export function contactPageLd({
  url,
  name,
  description,
  person,
}: {
  url: string
  name: string
  description: string
  person: ReturnType<typeof personLd>
}) {
  return { '@context': CONTEXT, '@type': 'ContactPage', name, description, url, mainEntity: person }
}

/** An open source package. Points at the npm page and the repository when there is one. */
export function softwareSourceCodeLd(p: {
  url: string
  name: string
  description: string
  npm: string
  github?: string
  version: string
  license: string
  published: Date
  modified?: Date
  keywords?: string[]
  author: ReturnType<typeof personLd>
}) {
  return {
    '@context': CONTEXT,
    ...clean({
      '@type': 'SoftwareSourceCode',
      name: p.name,
      description: p.description,
      url: p.url,
      codeRepository: p.github,
      sameAs: [p.npm],
      version: p.version,
      license: p.license,
      datePublished: p.published.toISOString(),
      dateModified: (p.modified ?? p.published).toISOString(),
      keywords: p.keywords,
      author: p.author,
      inLanguage: 'en',
    }),
  }
}

/** Safe to put inside a script tag: "<" is escaped so content can never close it. */
export function serializeLd(data: object | object[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Plain text from a markdown line, for meta descriptions. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** A meta description of at most `max` characters, cut at a word boundary. */
export function describe(text: string, max = 155): string {
  const t = plainText(text)
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1).replace(/\s+\S*$/, '')
  return `${cut}…`
}

export function webPageLd(p: {
  url: string
  name: string
  description: string
  modified?: Date
}) {
  return {
    '@context': CONTEXT,
    ...clean({
      '@type': 'WebPage',
      '@id': `${p.url}#webpage`,
      url: p.url,
      name: p.name,
      description: p.description,
      inLanguage: 'en',
      dateModified: p.modified?.toISOString(),
    }),
  }
}

export const TITLE_MAX = 60

export function pageTitle(title: string, siteTitle: string, max = TITLE_MAX): string {
  const full = `${title} | ${siteTitle}`
  return full.length > max ? title : full
}
