/** Formatage monétaire/numérique localisé (configuré par site via site-config). */
import { LOCALE_TAG, CURRENCY } from '../data/site-config';

/** Arabe à chiffres latins : c'est l'écriture des bulletins de paie, des barèmes officiels et de Qiwa. */
export const NUM_TAG = `${LOCALE_TAG}-u-nu-latn`;
/** Langue d'affichage des nombres : l'arabe (chiffres latins) ou l'anglais (version /en/). */
export type NumLang = 'ar' | 'en';
const TAGS: Record<NumLang, string> = { ar: NUM_TAG, en: 'en-GB' };
const cache = new Map<string, Intl.NumberFormat>();
function nf(opts: Intl.NumberFormatOptions, lang: NumLang = 'ar'): Intl.NumberFormat {
  const k = lang + JSON.stringify(opts);
  if (!cache.has(k)) cache.set(k, new Intl.NumberFormat(TAGS[lang], opts));
  return cache.get(k)!;
}
/** Montant en riyals : « 8,010 ريال », en anglais « SAR 8,010 ». La devise `CURRENCY` reste dans les données structurées. */
export const CURRENCY_CODE = CURRENCY;
export function formatMoney(value: number, decimals = 0, lang: NumLang = 'ar'): string {
  const n = nf({ minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value);
  return lang === 'en' ? `SAR\u00a0${n}` : `${n}\u00a0ريال`;
}
/** Écart signé (+ hausse, − baisse, rien pour zéro) : requis par la trame. */
export function formatEcart(value: number, decimals = 0, money = true, lang: NumLang = 'ar'): string {
  const abs = money ? formatMoney(Math.abs(value), decimals, lang) : formatNumber(Math.abs(value), decimals, lang); // sans signe : remis à la ligne suivante, sans marque bidi
  return value > 0 ? `+${abs}` : value < 0 ? `−${abs}` : abs;
}
export function formatNumber(value: number, decimals = 0, lang: NumLang = 'ar'): string {
  return nf({ minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value);
}
/** Nombre tiré des paramètres et inséré dans un texte : décimales utiles seulement (13,18 · 111,8 · 548),
 *  toujours au format de la locale. Jamais `{P.x}` ni `toFixed` dans une page (RECETTE §4, §17.4). */
export function formatDecimal(value: number, max = 2, lang: NumLang = 'ar'): string {
  return nf({ maximumFractionDigits: max }, lang).format(value);
}
export function formatPercent(value: number, decimals = 1, lang: NumLang = 'ar'): string {
  // Toutes langues : espace insécable avant % (RECETTE §7) ; Intl n'en met pas en anglais (« 3.5% »).
  return nf({ style: 'percent', minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value).replace(/(\d)\s?%/, '$1\u00a0%');
}
/** Chiffres arabes (٠١٢…, ۰۱۲…) et séparateurs arabes ramenés aux chiffres latins avant lecture. */
export function latinDigits(input: string): string {
  return input.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06f0)).replace(/\u066B/g, '.').replace(/\u066C/g, ',');
}
export function parseLocaleNumber(input: string): number {
  const cleaned = latinDigits(input).replace(/[^\d.,-]/g, '');
  // Détecte le séparateur décimal : le dernier des deux symboles
  const lastComma = cleaned.lastIndexOf(','), lastDot = cleaned.lastIndexOf('.');
  let s = cleaned;
  if (lastComma > lastDot) s = cleaned.replace(/\./g, '').replace(',', '.');
  // « 35.000 » en danois, néerlandais ou allemand : point séparateur de milliers, pas décimal.
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) s = cleaned.replace(/\./g, '');
  else s = cleaned.replace(/,/g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

/** Date de mise à jour écrite dans la langue de la page (registre 2026-09-21) : « 27 September 2026 »,
 *  jamais le format machine. Fuseau UTC forcé, sinon la date recule d'un jour à l'ouest de Greenwich.
 *  Le format ISO reste dans l'attribut `datetime` de la balise <time>. */
export function displayDate(iso: string, langTag: string): string {
  // Anglais de la version saoudienne : « 14 November 2026 » (ordre jour-mois, comme les documents officiels).
  const tag = langTag.startsWith('ar') ? `${langTag}-u-ca-gregory-nu-latn` : langTag.startsWith('en') ? 'en-GB' : langTag;
  const s = new Date(`${iso}T00:00:00Z`).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  // Français : « 1er novembre », jamais « 1 novembre » (ordinal du premier jour du mois).
  return langTag.startsWith('fr') ? s.replace(/^1 /, '1er ') : s;
}

/** Date hégirienne (calendrier Umm al-Qura) d'une date grégorienne ISO : « 9 جمادى الأولى 1448 هـ ». */
export function hijriDate(iso: string, lang: NumLang = 'ar'): string {
  // Anglais : « 4 Jumada II 1448 AH ».
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-GB-u-ca-islamic-umalqura' : 'ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
/** Année hégirienne Umm al-Qura d'une date ISO. */
export function hijriYear(iso: string): number {
  const p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { year: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(`${iso}T12:00:00Z`));
  return parseInt(p.find((x) => x.type === 'year')!.value, 10);
}
