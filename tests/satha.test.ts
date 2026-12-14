import { describe, it, expect } from 'vitest';
import { estimate, roadKm, routeEstimate, isNight } from '../src/lib/engine/satha';
import { P } from '../src/lib/engine/params';

const base = { truck: 'flatbed', vehicle: 'sedan', night: false, recovery: false } as const;

describe('distances (grand cercle × facteur routier, ±10 %)', () => {
  it('Riyad – Djeddah ≈ 950 km de route', () => { const k = roadKm('riyadh', 'jeddah'); expect(k).toBeGreaterThan(900); expect(k).toBeLessThan(1050); });
  it('Riyad – Dammam ≈ 400 km', () => { const k = roadKm('riyadh', 'dammam'); expect(k).toBeGreaterThan(360); expect(k).toBeLessThan(450); });
  it('Djeddah – La Mecque ≈ 80 km', () => { const k = roadKm('jeddah', 'makkah'); expect(k).toBeGreaterThan(65); expect(k).toBeLessThan(100); });
  it('symétrique, nulle sur place', () => { expect(roadKm('hail', 'tabuk')).toBe(roadKm('tabuk', 'hail')); expect(roadKm('abha', 'abha')).toBe(0); });
});

describe('la fourchette contient chaque prix relevé (calage, params.observations)', () => {
  for (const o of P.observations.filter((x) => x.kind !== 'press-asked')) {
    it(`${o.id} : ${o.price} SAR`, () => {
      const km = o.km ?? roadKm(o.city, o.to!);
      const e = estimate({ ...base, km });
      expect(o.price).toBeGreaterThanOrEqual(e.low);
      expect(o.price).toBeLessThanOrEqual(e.high);
    });
  }
  it('le prix demandé de 800 SAR sur Djeddah – La Mecque sort de la fourchette (abus signalé par la presse)', () => {
    expect(routeEstimate('jeddah', 'makkah').high).toBeLessThan(800);
  });
});

describe('coefficients', () => {
  it('nuit, سطحة مغطاة, gros véhicule et dégagement font monter le prix', () => {
    const a = estimate({ ...base, km: 30 });
    expect(estimate({ ...base, km: 30, night: true }).mid).toBeGreaterThan(a.mid);
    expect(estimate({ ...base, km: 30, truck: 'covered' }).mid).toBeGreaterThan(estimate({ ...base, km: 30, truck: 'hydraulic' }).mid);
    expect(estimate({ ...base, km: 30, vehicle: 'large' }).mid).toBeGreaterThan(a.mid);
    const r = estimate({ ...base, km: 30, recovery: true });
    expect(r.low - a.low).toBeGreaterThanOrEqual(P.recovery.low - 10);
  });
  it('bornes : km négatif ramené à 0, km énorme plafonné', () => {
    expect(estimate({ ...base, km: -5 }).km).toBe(0);
    expect(estimate({ ...base, km: 99999 }).km).toBe(P.price.maxKm);
  });
  it('arrondi à 10 SAR, bas ≤ milieu ≤ haut', () => {
    for (const km of [0, 7, 33, 120, 480, 1300]) {
      const e = estimate({ ...base, km });
      expect(e.low % 10).toBe(0); expect(e.high % 10).toBe(0);
      expect(e.low).toBeLessThanOrEqual(e.mid); expect(e.mid).toBeLessThanOrEqual(e.high);
    }
  });
});

describe('isNight (heure du téléphone)', () => {
  it('bascule à 22 h et à 6 h', () => {
    expect([5, 6, 21, 22, 23, 0].map(isNight)).toEqual([true, false, false, true, true, true]);
  });
});
