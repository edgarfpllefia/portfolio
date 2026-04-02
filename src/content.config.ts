import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";

const experiencia = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experiencia" }),
  schema: z.object({
    empresa: z.string(),
    puesto: z.string(),
    fechaInicio: z.string(),
    fechaFin: z.string(),
  }),
});

export const collections = { experiencia };
