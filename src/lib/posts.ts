import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

const byDateDesc = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** Drafts are visible in dev and excluded from production builds. */
async function getPublished(): Promise<Post[]> {
	return getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
}

export function postLang(post: Post): Lang {
	return post.id.split('/')[0] as Lang;
}

export function postSlug(post: Post): string {
	return post.id.split('/').slice(1).join('/');
}

/** Posts written in `lang`. */
export async function getPosts(lang: Lang): Promise<Post[]> {
	return (await getPublished()).filter((p) => postLang(p) === lang).sort(byDateDesc);
}

/**
 * Listing for `lang`: native posts plus posts that only exist in the other
 * language (flagged so the UI can label them).
 */
export async function getListing(lang: Lang): Promise<{ post: Post; foreign: boolean }[]> {
	const all = await getPublished();
	const native = all.filter((p) => postLang(p) === lang);
	const nativeKeys = new Set(native.map((p) => p.data.translationKey));
	const foreign = all.filter((p) => postLang(p) !== lang && !nativeKeys.has(p.data.translationKey));
	return [...native.map((post) => ({ post, foreign: false })), ...foreign.map((post) => ({ post, foreign: true }))].sort(
		(a, b) => byDateDesc(a.post, b.post),
	);
}

export async function getTranslation(post: Post): Promise<Post | undefined> {
	const all = await getPublished();
	return all.find((p) => p.data.translationKey === post.data.translationKey && postLang(p) !== postLang(post));
}
