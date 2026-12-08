import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

/** Layers of the stack, top to bottom. Order matters: the homepage section draws them in this order. */
export const LAYERS = ['interfaces', 'models', 'compilers', 'hardware'] as const;
export type Layer = (typeof LAYERS)[number];

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) => z.object({
		title: z.string(),
		/** Short label for the homepage drawing. Falls back to title. */
		shortTitle: z.string().optional(),
		description: z.string().optional(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: image().optional(),
		audioPath: z.string().optional(),
		audioType: z.string().optional(),
		/** Layers this post works across. Posts without layers stay off the homepage section drawing. */
		layers: z.array(z.enum(LAYERS)).nonempty().optional(),
	}),
});

export const collections = { posts };
