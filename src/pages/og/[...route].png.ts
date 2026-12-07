import type { APIRoute, GetStaticPaths } from 'astro';
import { getEntry } from 'astro:content';
import { formatDate } from '../../i18n/utils';
import { languages, type Lang } from '../../i18n/ui';
import { renderOgImage } from '../../lib/og';
import { getPosts, postLang } from '../../lib/posts';

type Card = { eyebrow: string; title: string; meta?: string };

// Routes: /og/site-<lang>.png for pages, /og/<lang>/<slug>.png for posts.
export const getStaticPaths = (async () => {
	const langs = Object.keys(languages) as Lang[];
	const site = await Promise.all(
		langs.map(async (lang) => {
			const profile = (await getEntry('profile', lang))!.data;
			return { params: { route: `site-${lang}` }, props: { eyebrow: profile.title, title: profile.name } satisfies Card };
		}),
	);
	const posts = (await Promise.all(langs.map(getPosts))).flat().map((post) => ({
		params: { route: post.id },
		props: {
			eyebrow: post.data.tags.map((t) => `#${t}`).join('  '),
			title: post.data.title,
			meta: formatDate(post.data.pubDate, postLang(post)),
		} satisfies Card,
	}));
	return [...site, ...posts];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOgImage(props as Card);
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
