import { defineCollection, z } from 'astro:content';

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.date(),
});

const blog = defineCollection({ type: 'content', schema: blogSchema });

// FXR-3379: the German posts. Same file names (slugs) as the English ones, so
// /blog/<slug> and /de/blog/<slug> are counterparts without a mapping table.
const blogDe = defineCollection({ type: 'content', schema: blogSchema });

export const collections = { blog, 'blog-de': blogDe };
