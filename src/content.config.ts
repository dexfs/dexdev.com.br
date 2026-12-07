import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts live in src/content/blog/<lang>/<slug>/index.mdx, so entry ids are "<lang>/<slug>".
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().max(70),
			description: z.string().min(50).max(170),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).min(1).max(5),
			// Same value in both languages links a post to its translation.
			translationKey: z.string(),
			draft: z.boolean().default(false),
			heroImage: z.optional(image()),
		}),
});

// Data collections: one YAML file per language, so entry ids are "en" and "pt".
const dataLoader = (name: string) => glob({ base: `./src/data/${name}`, pattern: '*.yaml' });
const yearMonth = z.string().regex(/^\d{4}-\d{2}$/);

const profile = defineCollection({
	loader: dataLoader('profile'),
	schema: z.object({
		name: z.string(),
		title: z.string(),
		headline: z.string(),
		summary: z.array(z.string()),
		impact: z.array(z.object({ value: z.string(), label: z.string() })),
		skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
		languages: z.array(z.string()),
	}),
});

const experience = defineCollection({
	loader: dataLoader('experience'),
	schema: z.object({
		items: z.array(
			z.object({
				company: z.string(),
				role: z.string(),
				start: yearMonth,
				// Absent means current position.
				end: yearMonth.optional(),
				bullets: z.array(z.string()),
				stack: z.array(z.string()),
			}),
		),
	}),
});

const work = defineCollection({
	loader: dataLoader('work'),
	schema: z.object({
		items: z.array(
			z.object({
				title: z.string(),
				problem: z.string(),
				solution: z.string(),
				impact: z.array(z.string()),
				stack: z.array(z.string()),
				// Post slug, once a case study gets its own article.
				post: z.string().optional(),
			}),
		),
	}),
});

export const collections = { blog, profile, experience, work };
