export const languages = {
	en: 'English',
	pt: 'Português',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const htmlLang: Record<Lang, string> = {
	en: 'en',
	pt: 'pt-BR',
};

export const ui = {
	en: {
		'site.title': 'André Santos',
		'site.description':
			'Senior Software Engineer (Go, Node.js, React.js). Writing about backend, payments and AI-assisted engineering.',
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.work': 'Work',
		'blog.title': 'Blog',
		'blog.description': 'Posts about backend, payments and AI-assisted engineering.',
		'blog.empty': 'No posts yet.',
		'blog.otherLang': '(in Portuguese)',
		'post.readIn': 'Ler em português',
		'post.updated': 'Last updated on',
		'notFound.title': 'Page not found',
		'notFound.back': 'Back to home',
		'lang.switch': 'Português',
	},
	pt: {
		'site.title': 'André Santos',
		'site.description':
			'Senior Software Engineer (Go, Node.js, React.js). Escrevo sobre backend, pagamentos e engenharia assistida por IA.',
		'nav.home': 'Início',
		'nav.blog': 'Blog',
		'nav.work': 'Trabalhos',
		'blog.title': 'Blog',
		'blog.description': 'Posts sobre backend, pagamentos e engenharia assistida por IA.',
		'blog.empty': 'Nenhum post ainda.',
		'blog.otherLang': '(em inglês)',
		'post.readIn': 'Read in English',
		'post.updated': 'Atualizado em',
		'notFound.title': 'Página não encontrada',
		'notFound.back': 'Voltar ao início',
		'lang.switch': 'English',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['en'];
