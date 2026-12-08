import { getCollection, type CollectionEntry } from 'astro:content';
import getReadingTime from 'reading-time';
import type { Lang } from '../i18n/ui';
import { localizePath } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;
export type ListingEntry = { post: Post; foreign: boolean };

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

/** Posts live at the site root: /<slug>/ and /pt/<slug>/. */
export function postHref(post: Post): string {
	return localizePath(postLang(post), postSlug(post));
}

/** Whole minutes, at least 1. Counts the raw MDX source, which is close enough. */
export function minutesRead(post: Post): number {
	return Math.max(1, Math.ceil(getReadingTime(post.body ?? '').minutes));
}

export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Posts written in `lang`, newest first. */
export async function getPosts(lang: Lang): Promise<Post[]> {
	return (await getPublished()).filter((p) => postLang(p) === lang).sort(byDateDesc);
}

/**
 * Listing for `lang`: native posts plus posts that only exist in the other
 * language (flagged so the UI can label them).
 */
export async function getListing(lang: Lang): Promise<ListingEntry[]> {
	const all = await getPublished();
	const native = all.filter((p) => postLang(p) === lang);
	const nativeKeys = new Set(native.map((p) => p.data.translationKey));
	const foreign = all.filter((p) => postLang(p) !== lang && !nativeKeys.has(p.data.translationKey));
	return [...native.map((post) => ({ post, foreign: false })), ...foreign.map((post) => ({ post, foreign: true }))].sort(
		(a, b) => byDateDesc(a.post, b.post),
	);
}

/** Tags used in the `lang` listing, with their display name and post count. */
export async function getTags(lang: Lang): Promise<{ slug: string; name: string; entries: ListingEntry[] }[]> {
	const tags = new Map<string, { slug: string; name: string; entries: ListingEntry[] }>();
	for (const entry of await getListing(lang)) {
		for (const name of entry.post.data.tags) {
			const slug = tagSlug(name);
			if (!tags.has(slug)) tags.set(slug, { slug, name, entries: [] });
			tags.get(slug)!.entries.push(entry);
		}
	}
	return [...tags.values()].sort((a, b) => b.entries.length - a.entries.length || a.name.localeCompare(b.name));
}

export async function getTranslation(post: Post): Promise<Post | undefined> {
	const all = await getPublished();
	return all.find((p) => p.data.translationKey === post.data.translationKey && postLang(p) !== postLang(post));
}

/** Older and newer neighbours among posts in the same language. */
export async function getAdjacent(post: Post): Promise<{ older?: Post; newer?: Post }> {
	const posts = await getPosts(postLang(post));
	const i = posts.findIndex((p) => p.id === post.id);
	return { newer: posts[i - 1], older: posts[i + 1] };
}
