import { route, type Locale } from './routes';
import { pagesFor, pageById } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  ar: { home: 'حاسبة سعر السطحة', method: 'من أين جاءت هذه الأرقام؟', about: 'من نحن', widget: 'ضع الحاسبة في موقعك', contact: 'التواصل', editorial: 'كيف نكتب', privacy: 'الخصوصية', terms: 'الإشعار القانوني', cookies: 'ملفات تعريف الارتباط' },
  // Widget, contact et politique éditoriale : en arabe seulement, le libellé anglais le dit.
  en: { home: 'Tow-truck price calculator', method: 'Where do these figures come from?', about: 'About us', widget: 'Embed the calculator (Arabic)', contact: 'Contact (Arabic)', editorial: 'Editorial policy (Arabic)', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
const GROUP_LABEL: Record<Locale, Record<Group, string>> = {
  ar: { mudun: 'السطحة حسب المدينة', bayn: 'بين المدن', anwa: 'أنواع السطحات' },
  en: { mudun: 'Tow truck by city', bayn: 'Between cities', anwa: 'Truck types' },
};
export const GROUPS_ORDER: Group[] = ['mudun', 'bayn', 'anwa'];
export const groupLabel = (g: Group, lang: Locale = 'ar') => GROUP_LABEL[lang][g];
export const label = (id: string, lang: Locale = 'ar') => CORE[lang][id] ?? pageById(id, lang)?.nav ?? pageById(id)?.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => pagesFor(lang).filter((p) => p.group === g).map((p) => link(p.id, lang));
export function navCategories(lang: Locale): NavCategory[] {
  // Testeurs naïfs (9e passage) : « بين المدن وأنواع السطحات » mélangeait deux choses ; ces deux pages sont des entrées directes (navDirect).
  return [{ label: GROUP_LABEL[lang].mudun, links: inGroup('mudun', lang) }];
}
export const navDirect = (lang: Locale): NavLink[] => [...inGroup('bayn', lang), ...inGroup('anwa', lang), link('method', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => {
  const all = inGroup('mudun', lang);
  const half = Math.ceil(all.length / 2);
  return [
    { label: GROUP_LABEL[lang].mudun, links: all.slice(0, half) },
    { label: lang === 'en' ? 'More cities' : 'مدن أخرى', links: all.slice(half) },
    { label: lang === 'en' ? 'Intercity and truck types' : 'بين المدن وأنواع السطحات', links: [...inGroup('bayn', lang), ...inGroup('anwa', lang)] },
    { label: lang === 'en' ? 'About the site' : 'عن الموقع', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
  ];
};
export const popularLinks = (lang: Locale): NavLink[] => inGroup('mudun', lang).slice(0, 6);
