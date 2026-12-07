import { getEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

function ensure<T>(entry: T | undefined, file: string): T {
	if (!entry) throw new Error(`Missing ${file}`);
	return entry;
}

export async function getProfile(lang: Lang) {
	return ensure(await getEntry('profile', lang), `src/data/profile/${lang}.yaml`).data;
}

export async function getExperience(lang: Lang) {
	return ensure(await getEntry('experience', lang), `src/data/experience/${lang}.yaml`).data.items;
}

export async function getWork(lang: Lang) {
	return ensure(await getEntry('work', lang), `src/data/work/${lang}.yaml`).data.items;
}
