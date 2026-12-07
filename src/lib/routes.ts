import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import type { Lang } from '../i18n/ui';
import { localizePath, useTranslations } from '../i18n/utils';
import { getPosts, getTags, postSlug } from './posts';

/** getStaticPaths body shared by /tags/[tag] and /pt/tags/[tag]. */
export async function tagPaths(lang: Lang) {
	return (await getTags(lang)).map(({ slug, name, entries }) => ({
		params: { tag: slug },
		props: { name, entries },
	}));
}

/** getStaticPaths body shared by /blog/[...slug] and /pt/blog/[...slug]. */
export async function postPaths(lang: Lang) {
	return (await getPosts(lang)).map((post) => ({
		params: { slug: postSlug(post) },
		props: { post },
	}));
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
			link: localizePath(lang, `blog/${postSlug(post)}`),
		})),
	});
}
