// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Posts marked `unlisted: true` get a page but stay out of the sitemap.
const postsDir = new URL('./src/content/posts/', import.meta.url);
const unlisted = readdirSync(postsDir)
	.filter((f) => /^unlisted:\s*true\s*$/m.test(readFileSync(new URL(f, postsDir), 'utf8').split(/^---\s*$/m)[1] ?? ''))
	.map((f) => `/posts/${f.replace(/\.mdx?$/, '')}/`);

// https://astro.build/config
export default defineConfig({
	site: 'https://apurva-mishra.com',
	integrations: [mdx(), sitemap({ filter: (page) => !unlisted.some((u) => page.endsWith(u)) })],
	prefetch: true,
});
