import { getCollection, type CollectionEntry } from 'astro:content';
import { LAYERS, type Layer } from '../content.config';
import { projects } from '../data/projects';

export type Post = CollectionEntry<'posts'>;

/** One mark on the homepage section drawing: a project or a post. */
export interface StackItem {
	id: string;
	kind: 'work' | 'post';
	title: string;
	label: string;
	href: string;
	date: Date;
	dateLabel: string;
	text: string;
	links: { label: string; href: string }[];
	/** Top-most and bottom-most layer index; the drawing spans everything between. */
	from: number;
	to: number;
	layersLabel: string;
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const month = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Sheet number for a post, e.g. "08". Posts are numbered by their file id. */
export const sheetNo = (post: Post) => post.id.padStart(2, '0');

const newestFirst = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
const buildable = (p: Post) => import.meta.env.DEV || !p.data.draft;

/** Posts that appear in listings, newest first. Drafts only in dev; unlisted never. */
export async function getPosts(): Promise<Post[]> {
	return (await getCollection('posts', (p) => buildable(p) && !p.data.unlisted)).sort(newestFirst);
}

/** Every post that gets a page, including unlisted ones. */
export async function getPostPages(): Promise<Post[]> {
	return (await getCollection('posts', buildable)).sort(newestFirst);
}

/** "27 OCT 2026": the date format used on the drawing. */
export const sheetDate = (d: Date) =>
	d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).toUpperCase();

/** Rough reading time from the raw MDX, ignoring imports and JSX tags. */
export function readingMinutes(post: Post): number {
	const text = (post.body ?? '').replace(/^import .*$/gm, '').replace(/<[^>]+>/g, ' ');
	return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));
}

/** Latest date anything on the site was issued or revised; drives the title block stamp. */
export function issuedDate(posts: Post[]): Date {
	const last = (p: Post) => p.data.revisions?.at(-1)?.date ?? p.data.updatedDate ?? p.data.pubDate;
	return new Date(Math.max(...posts.filter((p) => !p.data.draft).map((p) => last(p).valueOf())));
}

function span(layers: readonly Layer[]) {
	const idx = layers.map((l) => LAYERS.indexOf(l));
	const from = Math.min(...idx);
	const to = Math.max(...idx);
	return {
		from,
		to,
		layersLabel: from === to ? cap(LAYERS[from]) : `${cap(LAYERS[from])} → ${cap(LAYERS[to])}`,
	};
}

/** Projects plus every post that declares layers, oldest first. */
export function stackItems(posts: Post[]): StackItem[] {
	const work: StackItem[] = projects.map((p) => ({
		id: p.mark,
		kind: 'work',
		title: p.title,
		label: p.title,
		href: p.href,
		date: p.date,
		dateLabel: p.dateLabel,
		text: p.text,
		links: p.links,
		...span(p.layers),
	}));
	const writing: StackItem[] = posts
		.filter((p) => p.data.layers)
		.map((p) => ({
			id: sheetNo(p),
			kind: 'post',
			title: p.data.title,
			label: p.data.shortTitle ?? p.data.title,
			href: `/posts/${p.id}/`,
			date: p.data.pubDate,
			dateLabel: month(p.data.pubDate),
			text: p.data.description && p.data.description !== 'TBD' ? p.data.description : '',
			links: [{ label: `Read sheet ${sheetNo(p)}`, href: `/posts/${p.id}/` }],
			...span(p.data.layers!),
		}));
	return [...work, ...writing].sort((a, b) => a.date.valueOf() - b.date.valueOf());
}
