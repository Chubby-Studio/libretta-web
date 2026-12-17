import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// A post is src/content/blog/<language>/<slug>.md. The file name is the URL slug, in the
// language of the post, and `key` ties together the translations of the same post.
const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      key: z.string(),
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      // Who made the cover. Without it, the cover is said to be generated with AI and treated by Libretta.
      imageCredit: z.string().optional(),
      category: z.string().optional(),
      tags: z.array(z.string()).default([]),
      // An id of src/lib/authors.ts. Without it the post is signed by the team.
      author: z.string().optional(),
      // The answer first: two to four sentences a reader, or an assistant, can quote on their own.
      takeaways: z.array(z.string()).default([]),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
      // The language code of the post this one was machine translated from; a note says so.
      translatedFrom: z.string().optional(),
      draft: z.boolean().default(false),
    })
      // A cover without a description is invisible to screen readers, image search and assistants.
      .refine((post) => !post.image || post.imageAlt, { message: "A post with `image` needs `imageAlt`", path: ["imageAlt"] }),
});

export const collections = { blog };
