import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
	return !!value && value in languages;
}

export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	return isLang(first) ? first : defaultLang;
}

export function useTranslations(lang: Lang) {
	return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path for `lang`, e.g. localizePath('pt', 'blog/foo') -> '/pt/blog/foo/'. */
export function localizePath(lang: Lang, path = ''): string {
	return getRelativeLocaleUrl(lang, path.replace(/^\/+/, ''));
}

export function otherLang(lang: Lang): Lang {
	return lang === 'en' ? 'pt' : 'en';
}

/** Same page in the other language, assuming identical route structure. */
export function switchLangPath(url: URL, to: Lang): string {
	const from = getLangFromUrl(url);
	const rest = from === defaultLang ? url.pathname : url.pathname.replace(new RegExp(`^/${from}`), '');
	return localizePath(to, rest);
}

export function formatDate(date: Date, lang: Lang): string {
	return date.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		// Frontmatter dates are parsed as UTC midnight; formatting in local time would shift them a day back in Brazil.
		timeZone: 'UTC',
	});
}
