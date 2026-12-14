import { makeRouter, type RouteDef } from './routes-core';
import { PAGES, PAGES_EN } from '../lib/guides';
export const LOCALES = ['ar', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ar';
export const dirOf = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');
/** Une route arabe, et sa version anglaise quand elle existe (`en`). Les pages légales et le widget
 *  (noindex) restent en arabe : le routeur renvoie vers la version arabe quand l'anglaise manque. */
const R = (id: string, slug: string, noindex = false, en?: string): RouteDef<Locale> => ({ id, paths: { ar: `/ar/${slug}/`, ...(en ? { en: `/en/${en}/` } : {}) }, ...(noindex ? { noindex } : {}) });
const CORE: RouteDef<Locale>[] = [
  { id: 'home', paths: { ar: '/ar/', en: '/en/' } },
  R('method', 'method', false, 'method'),
  R('about', 'about', false, 'about'),
  R('widget', 'widget', true),
  R('contact', 'contact', true),
  R('editorial', 'editorial-policy', true),
  // Pages légales : arabe et anglais (écrites en littéral pour gen-legal-pages.py).
  { id: 'privacy', paths: { ar: '/ar/privacy/', en: '/en/privacy/' }, noindex: true },
  { id: 'terms', paths: { ar: '/ar/legal-notice/', en: '/en/legal-notice/' }, noindex: true },
  { id: 'cookies', paths: { ar: '/ar/cookies/', en: '/en/cookies/' }, noindex: true },
];
export const ROUTES: RouteDef<Locale>[] = [CORE[0], ...PAGES.map((p) => R(p.id, p.slug, false, PAGES_EN.find((e) => e.id === p.id)?.slug)), ...CORE.slice(1)];
export const { NOINDEX_PATHS, route, hasRoute, altPaths } = makeRouter(LOCALES, ROUTES);
