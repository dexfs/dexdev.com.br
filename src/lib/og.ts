import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

// Satori needs raw font files (not woff2), so they come straight from the Fontsource packages.
const fontFile = (pkg: string, file: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
	fonts ??= Promise.all([
		fontFile('fraunces', 'fraunces-latin-600-normal.woff'),
		fontFile('ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'),
		fontFile('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff'),
	]).then(([display, regular, semibold]) => [
		{ name: 'Fraunces', data: display, weight: 600, style: 'normal' },
		{ name: 'Plex', data: regular, weight: 400, style: 'normal' },
		{ name: 'Plex', data: semibold, weight: 600, style: 'normal' },
	]);
	return fonts;
}

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

const PAPER = '#f6f3ec';
const INK = '#1b1d1a';
const MUTED = '#5c5f57';
const RULE = '#d9d3c4';
const ACCENT = '#0d6b4b';

/** 1200×630 PNG card: eyebrow, title, footer with site name and an optional meta line. */
export async function renderOgImage({ eyebrow, title, meta }: { eyebrow: string; title: string; meta?: string }) {
	const titleSize = title.length > 60 ? 60 : title.length > 35 ? 72 : 88;
	const svg = await satori(
		h(
			'div',
			{
				// Explicit border-box: otherwise padding is added to the 630px height and the footer falls off the canvas.
				boxSizing: 'border-box',
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: '72px 80px',
				backgroundColor: PAPER,
				backgroundImage: `repeating-linear-gradient(to bottom, transparent 0px, transparent 47px, ${RULE} 47px, ${RULE} 48px)`,
				fontFamily: 'Plex',
				color: INK,
				borderLeft: `16px solid ${ACCENT}`,
			},
			[
				h('div', { display: 'flex', fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: MUTED }, eyebrow),
				h(
					'div',
					{ display: 'flex', fontFamily: 'Fraunces', fontSize: titleSize, lineHeight: 1.05, letterSpacing: -1, maxWidth: 1000 },
					title,
				),
				h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 28 }, [
					h('div', { display: 'flex', fontWeight: 600 }, [
						h('span', { color: ACCENT }, '~/'),
						h('span', {}, 'dexdev.com.br'),
					]),
					h('div', { display: 'flex', color: MUTED }, meta ?? ''),
				]),
			],
		) as never,
		{ width: 1200, height: 630, fonts: await loadFonts() },
	);
	return sharp(Buffer.from(svg)).png().toBuffer();
}
