/**
 * Estimation du prix d'une سطحة. Il n'existe aucun tarif officiel : la grille est une ESTIMATION calée sur des
 * prix d'annonces et de presse datés (params-2026.json, `observations`). Fonctions pures, sans réseau.
 *
 * prix = (base + prixAuKm × km) × camion × véhicule × (nuit ? majoration : 1) + (dégagement ? forfait : 0)
 * calculé deux fois : ligne basse et ligne haute → une fourchette ; le milieu sert de « prix courant ».
 */
import { P, type CityId, type Truck, type Vehicle, type Line } from './params';

const R = 6371;
const rad = (d: number) => (d * Math.PI) / 180;
/** Distance routière approximative entre deux villes : grand cercle × facteur routier, arrondie à 5 km. */
export function roadKm(a: CityId, b: CityId): number {
  if (a === b) return 0;
  const A = P.cities[a], B = P.cities[b];
  const h = Math.sin(rad(B.lat - A.lat) / 2) ** 2 + Math.cos(rad(A.lat)) * Math.cos(rad(B.lat)) * Math.sin(rad(B.lon - A.lon) / 2) ** 2;
  const gc = 2 * R * Math.asin(Math.sqrt(h));
  return Math.round((gc * P.price.roadFactor) / 5) * 5;
}

export interface Input { km: number; truck: Truck; vehicle: Vehicle; night: boolean; recovery: boolean }
export interface Estimate { low: number; high: number; mid: number; km: number; factor: number; extraLow: number; extraHigh: number; baseLow: number; baseHigh: number }

const line = (l: Line, km: number) => l.base + l.perKm * km;
/** Arrondi à 10 riyals : un prix de سطحة ne se négocie pas au riyal près. Bas arrondi vers le bas, haut vers le
 *  haut : la fourchette affichée contient toujours la fourchette calculée (testeurs naïfs du 2026-11-23). */
const r10 = (x: number) => Math.round(x / 10) * 10;
export const floor10 = (x: number) => Math.floor(x / 10 + 1e-9) * 10;
export const ceil10 = (x: number) => Math.ceil(x / 10 - 1e-9) * 10;

export function estimate(i: Input): Estimate {
  const km = Math.min(Math.max(0, i.km), P.price.maxKm);
  const factor = P.truck[i.truck] * P.vehicle[i.vehicle] * (i.night ? P.night : 1);
  const extraLow = i.recovery ? P.recovery.low : 0, extraHigh = i.recovery ? P.recovery.high : 0;
  const baseLow = line(P.price.low, km), baseHigh = line(P.price.high, km);
  const low = floor10(baseLow * factor + extraLow), high = ceil10(baseHigh * factor + extraHigh);
  return { low, high, mid: r10((low + high) / 2), km, factor, extraLow, extraHigh, baseLow, baseHigh };
}

/** Prix courant d'un trajet entre deux villes, sedan, سطحة عادية, de jour. */
export const routeEstimate = (a: CityId, b: CityId, truck: Truck = 'flatbed', vehicle: Vehicle = 'sedan') =>
  estimate({ km: roadKm(a, b), truck, vehicle, night: false, recovery: false });

/** Nuit tarifaire : 22 h – 6 h (heure du téléphone). Testeurs naïfs (9e passage) : le champ « الوقت » se règle tout seul. */
export const isNight = (hour: number) => hour >= 22 || hour < 6;
