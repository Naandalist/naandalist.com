import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z
        .string()
        .max(60, 'Title should be 60 characters or less for optimal Open Graph display.'),
      /** One-line deck shown under the title on the post page. */
      subtitle: z.string().optional(),
      description: z
        .string()
        .max(155, 'Description should be 155 characters or less for optimal Open Graph display.'),
      date: z.coerce.date(),
      /** Set when a post is edited after publishing. Feeds dateModified and the sitemap. */
      updated: z.coerce.date().optional(),
      image: image().optional(),
      tags: z.array(z.string()).optional(),
      authors: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
    }),
})

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    pronouns: z.string().optional(),
    avatar: z.string(),
    bio: z.string().optional(),
    role: z.string().optional(),
    location: z.string().optional(),
    resume: z.url().optional(),
    mail: z.email().optional(),
    website: z.url().optional(),
    kofi: z.url().optional(),
    twitter: z.url().optional(),
    github: z.url().optional(),
    linkedin: z.url().optional(),
    instagram: z.url().optional(),
    discord: z.url().optional(),
    home: z
      .object({
        role: z.string(),
        timeZone: z.string().optional(),
        eyebrow: z.string(),
        headline: z.string(),
        tagline: z.string(),
        now: z.array(z.string()).optional(),
        openToWork: z.string().optional(),
        galleryLabel: z.string().optional(),
        galleryUrl: z.url().optional(),
      })
      .optional(),
    about: z
      .object({
        whoLabel: z.string(),
        greeting: z.string(),
        intro: z.string(),
        sceneLabel: z.string(),
        nickname: z.string(),
        bubbles: z.array(z.string()),
        buildLabel: z.string(),
        buildTitle: z.string(),
        buildBody: z.string(),
        highlights: z.array(z.object({ icon: z.string(), title: z.string(), text: z.string() })),
      })
      .optional(),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    /** Paragraphs shown in the project dialog. The card keeps the short description. */
    longDescription: z.array(z.string()).optional(),
    tags: z.array(z.string()),
    type: z.array(z.string()),
    asset: z.string().optional(),
    fallback: z.string().optional(),
    link: z.url().optional(),
    github: z.url().optional(),
    date: z.string().optional(),
    /** Set when the case study is edited. Feeds dateModified on the project page. */
    updated: z.coerce.date().optional(),
    techStack: z.array(z.string()).optional(),
    category: z.string().optional(),
    platforms: z.array(z.string()).optional(),
    price: z.string().optional(),
  }),
})

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      company: z.string(),
      role: z.string(),
      logo: image(),
      url: z.url().optional(),
      start: z.coerce.date(),
      /** Left out while the role is current. */
      end: z.coerce.date().optional(),
    }),
})

const npmjs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/npmjs' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    npm: z.url(),
    github: z.url().optional(),
    version: z.string(),
    license: z.string(),
    /** First publish. */
    date: z.coerce.date(),
    /** Latest release. Packages are listed by this, newest first. */
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
  }),
})

export const collections = { blog, authors, projects, work, npmjs }
