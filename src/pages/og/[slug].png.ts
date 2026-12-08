import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, getPostPages, sheetNo, sheetDate } from '../../lib/stack';
import { renderCard, type Card } from '../../lib/og';
import { SITE_DESCRIPTION } from '../../consts';

const cap = (s: string) => s.toUpperCase();
const clip = (s: string, n: number) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s);

export const getStaticPaths: GetStaticPaths = async () => {
	const listed = await getPosts();
	const total = String(listed.filter((p) => !p.data.draft).length).padStart(2, '0');
	const newest = listed.find((p) => !p.data.draft);
	const home: Card = {
		kicker: 'Sheet 00 · Index',
		title: "Hi, I'm Apurva.",
		lead: SITE_DESCRIPTION,
		sheet: `00 / ${total}`,
		issued: newest ? sheetDate(newest.data.pubDate) : '',
		layers: 'INTERFACES – HARDWARE',
	};
	const posts = (await getPostPages()).map((p) => ({
		params: { slug: p.id },
		props: {
			card: {
				kicker: `Sheet ${cap(sheetNo(p))} · Writing`,
				title: p.data.title,
				lead: p.data.description && p.data.description !== 'TBD' ? clip(p.data.description, 150) : undefined,
				sheet: p.data.unlisted || p.data.draft ? cap(sheetNo(p)) : `${sheetNo(p)} / ${total}`,
				issued: sheetDate(p.data.pubDate),
				layers: p.data.layers ? cap(p.data.layers.join(' · ')) : '—',
			} satisfies Card,
		},
	}));
	return [{ params: { slug: 'home' }, props: { card: home } }, ...posts];
};

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await renderCard(props.card as Card)), { headers: { 'Content-Type': 'image/png' } });
