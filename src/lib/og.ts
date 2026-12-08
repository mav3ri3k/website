/**
 * Share images (Open Graph / X cards), rendered at build time as a small
 * drawing sheet: frame, title, and a title block along the bottom.
 * satori lays out the markup with the site's fonts into SVG; sharp makes a PNG.
 */
import satori from 'satori';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
const fonts = [
	{ name: 'B612', data: font('b612', 'b612-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
	{ name: 'B612', data: font('b612', 'b612-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
	{ name: 'B612 Mono', data: font('b612-mono', 'b612-mono-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
	{ name: 'Caveat', data: font('caveat', 'caveat-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
];

const C = { paper: '#0f3166', hi: '#1a4682', line: '#f2f6fc', line2: 'rgba(242,246,252,.66)', line3: 'rgba(242,246,252,.16)', muted: '#b7c9e4', pencil: '#ffd23f', stamp: '#ff5b3a' };

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
	type,
	props: { style: { display: 'flex', ...style }, children },
});

export interface Card {
	kicker: string;
	title: string;
	lead?: string;
	sheet: string;
	issued: string;
	layers: string;
}

function cell(label: string, value: string, grow = 1, last = false): Node {
	return el('div', { flexDirection: 'column', flexGrow: grow, flexBasis: 0, padding: '14px 18px', borderRight: last ? 'none' : `1.5px solid ${C.line2}` },
		el('div', { fontFamily: 'B612 Mono', fontSize: 15, letterSpacing: 2, color: C.muted, textTransform: 'uppercase', marginBottom: 6 }, label),
		el('div', { fontFamily: 'B612', fontWeight: 700, fontSize: 22, color: C.line }, value),
	);
}

export async function renderCard(c: Card): Promise<Buffer> {
	const size = c.title.length > 60 ? 54 : c.title.length > 38 ? 64 : 80;
	const tree = el('div', {
		width: 1200, height: 630, padding: 26, backgroundColor: C.paper,
		backgroundImage: `radial-gradient(circle at 18% 12%, ${C.hi}, ${C.paper} 60%)`,
	},
		el('div', { flexDirection: 'column', width: 1148, height: 578, border: `2.5px solid ${C.line}`, position: 'relative' },
			// faint drafting grid
			el('div', {
				position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
				backgroundImage: `linear-gradient(to right, ${C.line3} 1px, transparent 1px), linear-gradient(to bottom, ${C.line3} 1px, transparent 1px)`,
				backgroundSize: '48px 48px', opacity: 0.45,
			}),
			el('div', { flexDirection: 'column', flexGrow: 1, padding: '44px 54px 0' },
				el('div', { fontFamily: 'B612 Mono', fontSize: 18, letterSpacing: 3, color: C.muted, textTransform: 'uppercase' }, c.kicker),
				el('div', { flexDirection: 'column', marginTop: 26 },
					el('div', { fontFamily: 'B612', fontWeight: 700, fontSize: size, lineHeight: 1.08, color: C.line, maxWidth: 860, letterSpacing: -1 }, c.title),
					el('div', { width: 260, height: 10, marginTop: 14, borderRadius: 6, backgroundColor: C.pencil, opacity: 0.9, transform: 'rotate(-1deg)' }),
				),
				...(c.lead ? [el('div', { fontFamily: 'B612', fontSize: 26, lineHeight: 1.4, color: C.muted, marginTop: 26, maxWidth: 900 }, c.lead)] : []),
				el('div', { marginTop: 'auto', marginBottom: 14, fontFamily: 'Caveat', fontWeight: 700, fontSize: 36, color: C.pencil, transform: 'rotate(-2deg)' }, 'apurva-mishra.com'),
			),
			el('div', {
				position: 'absolute', top: 40, right: 46, flexDirection: 'column', alignItems: 'center',
				border: `3px solid ${C.stamp}`, borderRadius: 6, padding: '6px 16px', color: C.stamp, transform: 'rotate(-7deg)', opacity: 0.85,
			},
				el('div', { fontFamily: 'B612', fontWeight: 700, fontSize: 26, letterSpacing: 5 }, 'ISSUED'),
				el('div', { fontFamily: 'B612 Mono', fontSize: 13, letterSpacing: 2 }, 'FOR REVIEW'),
			),
			el('div', { borderTop: `2.5px solid ${C.line}`, backgroundColor: 'rgba(10,38,80,.55)' },
				el('div', { flexDirection: 'column', flexGrow: 1.2, flexBasis: 0, padding: '14px 18px', borderRight: `1.5px solid ${C.line2}` },
					el('div', { fontFamily: 'B612 Mono', fontSize: 15, letterSpacing: 2, color: C.muted, marginBottom: 6 }, 'DRAWN BY'),
					el('div', { fontFamily: 'B612', fontWeight: 700, fontSize: 22, color: C.line }, 'Apurva Mishra'),
				),
				cell('Layers', c.layers, 1.4),
				cell('Issued', c.issued, 1),
				cell('Sheet', c.sheet, 0.7, true),
			),
		),
	);
	const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
	return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
