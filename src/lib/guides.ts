/** Registry of guides: every file of `src/content/pages/` (Arabic) and `src/content/pages-en/` (English) is loaded here. */
import type { PageDef, PageText, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>('../content/pages/*.ts', { eager: true });
const modsEn = import.meta.glob<{ default: PageText }>('../content/pages-en/*.ts', { eager: true });
const base = (file: string) => file.split('/').pop()!.replace(/\.ts$/, '');
const order = (a: PageDef, b: PageDef) => a.order - b.order || a.id.localeCompare(b.id);
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    if (g.id !== base(file)) throw new Error(`${file}: id “${g.id}” differs from the file name`);
    return g;
  })
  .sort(order);
/** English pages: the Arabic page (tool, sources, related pages) with the English text. */
export const PAGES_EN: PageDef[] = Object.entries(modsEn)
  .map(([file, m]) => {
    const e = m.default;
    if (e.id !== base(file)) throw new Error(`${file}: id “${e.id}” differs from the file name`);
    const ar = PAGES.find((p) => p.id === e.id);
    if (!ar) throw new Error(`${file}: no Arabic page with id “${e.id}”`);
    return { ...ar, ...e };
  })
  .sort(order);
export const GROUPS: Group[] = ['mudun', 'bayn', 'anwa'];
export const pagesFor = (lang: string) => (lang === 'en' ? PAGES_EN : PAGES);
export const pageById = (id: string, lang = 'ar') => pagesFor(lang).find((p) => p.id === id);
