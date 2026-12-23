import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, type Locale } from '../i18n/ui';

export type Article = CollectionEntry<'articles'>;

/** `az/nizami` -> `nizami` */
export const slugOf = (article: Article): string => article.id.split('/').pop()!;

export async function listArticles(lang: Locale): Promise<Article[]> {
  const all = await getCollection(
    'articles',
    (a) => !a.data.draft && a.data.lang === lang,
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function listRecitations(lang: Locale): Promise<Article[]> {
  return (await listArticles(lang)).filter((a) => Boolean(a.data.audio));
}

/** All language versions of one article, keyed by language. */
export async function translationsOf(
  translationKey: string,
): Promise<Partial<Record<Locale, Article>>> {
  const all = await getCollection(
    'articles',
    (a) => !a.data.draft && a.data.translationKey === translationKey,
  );
  const out: Partial<Record<Locale, Article>> = {};
  for (const a of all) out[a.data.lang] = a;
  return out;
}

export function homeUrl(lang: Locale): string {
  return lang === DEFAULT_LOCALE ? '/' : `/${lang}/`;
}

export function articleUrl(lang: Locale, slug: string): string {
  return lang === DEFAULT_LOCALE ? `/articles/${slug}/` : `/${lang}/articles/${slug}/`;
}

export function recitationsUrl(lang: Locale): string {
  return lang === DEFAULT_LOCALE ? '/recitations/' : `/${lang}/recitations/`;
}

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
