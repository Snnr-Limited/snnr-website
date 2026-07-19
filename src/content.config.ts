import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const actionSchema = z.object({
  label: z.string(),
  href: z.string(),
  variant: z.enum(['primary', 'ghost']).default('primary'),
  disabled: z.boolean().default(false),
  note: z.string().optional(),
});

const sectionSchema = z.object({
  label: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
});

const site = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/site' }),
  schema: z.object({
    brand: z.string(),
    title: z.string(),
    description: z.string(),
    nav: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      }),
    ),
    hero: z.object({
      badge: z.string(),
      title: z.string(),
      description: z.string(),
      primaryAction: actionSchema,
      secondaryAction: actionSchema,
    }),
    sections: z.object({
      services: sectionSchema,
      portfolio: sectionSchema,
      about: sectionSchema.extend({
        paragraphs: z.array(z.string()),
        action: actionSchema,
        stats: z.array(
          z.object({
            value: z.string(),
            label: z.string(),
          }),
        ),
      }),
      careers: sectionSchema,
    }),
    footer: z.object({
      copyright: z.string(),
      creditPrefix: z.string(),
      creditText: z.string(),
      creditHref: z.string(),
    }),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    fullName: z.string(),
    icon: z.string(),
    status: z.string(),
    order: z.number(),
    roadmap: z.array(z.string()).default([]),
    links: z.array(actionSchema).default([]),
  }),
});

const careers = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/careers' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/contact' }),
  schema: z.object({
    label: z.string(),
    title: z.string(),
    details: z.array(
      z.object({
        icon: z.string(),
        text: z.string(),
        href: z.string().optional(),
      }),
    ),
    form: z.object({
      recipientEmail: z.string().email(),
      nameLabel: z.string(),
      namePlaceholder: z.string(),
      emailLabel: z.string(),
      emailPlaceholder: z.string(),
      messageLabel: z.string(),
      messagePlaceholder: z.string(),
      submitLabel: z.string(),
    }),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Snnr Limited'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  site,
  services,
  products,
  careers,
  contact,
  blog,
};
