import type { BodySystem, Urgency } from './types';

export const systems: BodySystem[] = [
  { id: 'oddechowy', name: 'Oddechowy', short: 'Oddychanie i wymiana gazów', color: '#7FB8D6' },
  { id: 'krazenia', name: 'Krwionośny', short: 'Serce i naczynia krwionośne', color: '#E2554A' },
  { id: 'pokarmowy', name: 'Pokarmowy', short: 'Trawienie i wchłanianie', color: '#E0A458' },
  { id: 'nerwowy', name: 'Nerwowy', short: 'Mózg, rdzeń i nerwy', color: '#F2D16B' },
  { id: 'moczowy', name: 'Moczowy', short: 'Filtrowanie krwi', color: '#B48EDB' },
  { id: 'hormonalny', name: 'Hormonalny', short: 'Gruczoły i hormony', color: '#6CC5A8' },
];

export const urgencyMeta: Record<Urgency, { label: string; short: string; color: string; soft: string }> = {
  red: { label: 'Dzwoń na 112 – teraz', short: 'Teraz: 112', color: '#C8372D', soft: '#FBE4E1' },
  orange: { label: 'Dziś – SOR lub nocna i świąteczna opieka', short: 'Dziś', color: '#D9731F', soft: '#FCEBDB' },
  yellow: { label: 'W ciągu kilku dni – lekarz POZ', short: 'Kilka dni', color: '#C79A12', soft: '#FBF2D3' },
  green: { label: 'Możesz zostać w domu – obserwuj', short: 'Dom', color: '#3E8E5E', soft: '#E1F1E7' },
};
