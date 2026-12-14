/** Fichier de paramètres typé. Tout chiffre affiché ou calculé vient d'ici (RECETTE §4). */
import RAW from '../../data/params-2026.json';
export type SourceKey = keyof typeof RAW.sources;
export type CityId = keyof typeof RAW.cities;
export type Truck = keyof typeof RAW.truck;
export type Vehicle = keyof typeof RAW.vehicle;
export interface Line { base: number; perKm: number }
export interface Observation { id: string; city: CityId; to: CityId | null; km: number | null; price: number; kind: string; source: SourceKey; seen: string; note: { ar: string; en: string } }
export interface Params {
  retrieved_at: string; valid_to: string;
  price: { low: Line; high: Line; roadFactor: number; maxKm: number };
  truck: Record<Truck, number>; vehicle: Record<Vehicle, number>; night: number; recovery: { low: number; high: number };
  observations: Observation[];
  cities: Record<CityId, { ar: string; en: string; lat: number; lon: number }>;
  sources: Record<SourceKey, { label: { ar: string; en: string }; url: string; published?: string }>;
}
export const P = RAW as unknown as Params;
export const CITY_IDS = Object.keys(P.cities) as CityId[];
