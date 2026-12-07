import type { APIContext } from 'astro';
import { rssFeed } from '../../lib/routes';

export const GET = (context: APIContext) => rssFeed('pt', context);
