import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import type { Lang } from '../i18n/ui';
import { localizePath, useTranslations } from '../i18n/utils';
import { getPosts, getTags, postHref, postSlug } from './posts';

// Posts share the root with these routes, so a post slug can't use them.
const RESERVED_SLUGS = new Set(['about', 'search', 'tags', 'og', 'pt', 'blog', 'rss.xml', '404']);

/** getStaticPaths body shared by /tags/[tag] and /pt/tags/[tag]. */
export async function tagPaths(lang: Lang) {
	return (await getTags(lang)).map(({ slug, name, entries }) => ({
		params: { tag: slug },
		props: { name, entries },
	}));
}

/** getStaticPaths body shared by /[slug] and /pt/[slug]. */
export async function postPaths(lang: Lang) {
	return (await getPosts(lang)).map((post) => {
		const slug = postSlug(post);
		if (RESERVED_SLUGS.has(slug)) throw new Error(`Post slug "${slug}" (${post.id}) collides with a site route; rename the folder.`);
		return { params: { slug }, props: { post } };
	});
}

export async function rssFeed(lang: Lang, context: APIContext) {
	const t = useTranslations(lang);
	const posts = await getPosts(lang);
	return rss({
		title: t('site.title'),
		description: t('site.description'),
		site: context.site!,
		customData: `<language>${lang === 'pt' ? 'pt-BR' : 'en-US'}</language>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: postHref(post),
		})),
	});
}
