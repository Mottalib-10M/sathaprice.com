/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://sathaprice.com";
export const SITE_NAMES: Record<string, string> = {"ar": "سعر السطحة", "en": "Satha Price"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"ar": "ar-SA", "en": "en-SA"};
export const OG_LOCALES: Record<string, string> = {"ar": "ar_SA", "en": "en_GB"};
export const LOCALE_TAG = 'ar-SA';
export const CURRENCY = 'SAR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
export const LAST_UPDATED = '2026-11-23';
export const AUTHOR_NAME = 'Radif Partners';
/** Nom affiché dans la langue de la page, et présentation à la première mention (testeurs naïfs du 2026-11-23). */
export const AUTHOR_NAME_L: Record<string, string> = { ar: 'رديف بارتنرز', en: 'Radif Partners' };
export const AUTHOR_INTRO: Record<string, string> = { ar: 'يعدّه فريق تحرير صغير، لا يبيع خدمة ولا يأخذ عمولة.', en: 'An independent site that collects advertised tow-truck prices. We sell no service and take no commission.' };
export const AUTHOR_ROLE: Record<string, string> = {"ar": "ناشر أدلة أسعار خدمات السيارات في السعودية: السطحة والونش والنقل بين المدن", "en": "Publisher of Saudi car-service price guides: tow trucks, recovery and intercity car transport"};
export const AUTHOR_DESC: Record<string, string> = {"ar": "تجمع رديف بارتنرز أسعار السطحة المعلنة في السعودية وتؤرّخها، وتحوّلها إلى تقدير بحسب المسافة ونوع السيارة ونوع السطحة والوقت، مع ذكر مصدر كل رقم. لا تتقاضى عمولة من أي سائق، ولا تطلب منك رقم جوال لترى السعر.", "en": "Radif Partners collects and dates advertised tow-truck prices in Saudi Arabia and turns them into an estimate by distance, vehicle, truck type and time of day, citing the source of every figure. No driver pays us, and you never give a phone number to see a price."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"ar": ["سعر السطحة", "السطحة الهيدروليك", "نقل السيارات بين المدن", "لائحة نشاط نقل السيارات وسحب المركبات"], "en": ["Tow truck prices in Saudi Arabia", "Intercity car transport"]};
export const CONTACT_EMAIL = "contact@sathaprice.com";
export const THEME_COLOR = '#B45309';
export const LOGO_SYMBOL = 'سطحة';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-R0LQ5G2W4V';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zt4auq1v4x';
export const INDEXNOW_KEY = '068f89a6ab1e796f5f17198a3c05a1dc';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "فرنسا / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
