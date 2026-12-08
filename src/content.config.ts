import { file } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

// One YAML file per page: a list of groups, each a heading over a list of links.
// The loader sorts by id, so `order` sets the order on the page.
const groups = (path: string) =>
  defineCollection({
    loader: file(path),
    schema: z.object({
      order: z.number(),
      title: z.string(),
      entries: z.array(
        z.object({
          title: z.string(),
          // Left out when the project's page is gone; the entry stays as history.
          href: z.url().optional(),
          // House style: descriptions never end in a full stop.
          description: z
            .string()
            .refine((s) => !s.endsWith("."), "drop the final full stop")
            .optional(),
        })
      ),
    }),
  });

export const collections = {
  work: groups("src/content/work.yaml"),
  snapshot: groups("src/content/snapshot.yaml"),
};
