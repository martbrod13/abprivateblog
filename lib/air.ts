// Jakość powietrza na żywo – oficjalne dane GIOŚ (api.gios.gov.pl, wersja v1).
// Używane tylko po stronie serwera. Odpowiedzi są cache'owane przez Next.js
// (lista stacji – raz na dobę, indeks i pomiary – co 30 minut).
// Uwaga: API GIOŚ zwraca klucze po polsku (z literówką „wskażnika” w nazwach kategorii).

const BASE = 'https://api.gios.gov.pl/pjp-api/v1/rest';

/** Miasta, w których przyjmuje lekarz (+ Dąbrowa Górnicza jako najbliższa stacja dla Będzina). */
export const AIR_CITIES = ['Katowice', 'Sosnowiec', 'Będzin', 'Dąbrowa Górnicza', 'Piekary Śląskie'] as const;

export interface AirLevel {
  value: number;
  name: string;
  color: string;
  soft: string;
}

export const AIR_LEVELS: AirLevel[] = [
  { value: 0, name: 'Bardzo dobry', color: '#2e9e5b', soft: '#e1f3e8' },
  { value: 1, name: 'Dobry', color: '#7cb342', soft: '#eef6e3' },
  { value: 2, name: 'Umiarkowany', color: '#d4a20f', soft: '#fbf2d3' },
  { value: 3, name: 'Dostateczny', color: '#e07b24', soft: '#fcebdb' },
  { value: 4, name: 'Zły', color: '#c8372d', soft: '#fbe4e1' },
  { value: 5, name: 'Bardzo zły', color: '#7b1f4a', soft: '#f3dfe8' },
];

export function airLevel(value: number | null | undefined): AirLevel | null {
  if (value === null || value === undefined || value < 0) return null;
  return AIR_LEVELS.find((l) => l.value === value) ?? null;
}

/** Rady pulmonologa dla poszczególnych poziomów indeksu. Wersja robocza – do weryfikacji przez lekarza. */
export const AIR_ADVICE: Record<number, { everyone: string; sensitive: string }> = {
  0: {
    everyone: 'Świetny dzień na spacer, rower i wietrzenie mieszkania.',
    sensitive: 'Osoby z astmą i POChP mogą bez obaw ruszać się na zewnątrz – to dobry dzień na trening oddechowy.',
  },
  1: {
    everyone: 'Dobre warunki do aktywności na zewnątrz.',
    sensitive: 'Przy chorobach płuc i serca nie ma potrzeby zmieniać planów.',
  },
  2: {
    everyone: 'Można normalnie wychodzić, ale lepiej unikać intensywnego wysiłku przy ruchliwych ulicach.',
    sensitive: 'Astma, POChP, choroby serca: obserwuj objawy i miej lek ratunkowy przy sobie.',
  },
  3: {
    everyone: 'Ogranicz długi i intensywny wysiłek na zewnątrz.',
    sensitive: 'Osoby z chorobami płuc i serca, seniorzy i dzieci: przełóż trening na zewnątrz, krótko wietrz mieszkanie.',
  },
  4: {
    everyone: 'Ogranicz przebywanie na zewnątrz i nie wietrz mieszkania.',
    sensitive: 'Osoby z astmą, POChP i chorobami serca: zostań w domu, jeśli możesz. Gdy objawy się nasilają – skontaktuj się z lekarzem.',
  },
  5: {
    everyone: 'Unikaj wychodzenia z domu, nie wietrz, jeśli możesz – włącz oczyszczacz powietrza.',
    sensitive: 'Osoby wrażliwe nie powinny wychodzić. Przy narastającej duszności dzwoń na 112.',
  },
};

export interface AirStation {
  id: number;
  name: string;
  city: string;
  street: string | null;
  index: AirLevel | null;
  pm10: AirLevel | null;
  pm25: AirLevel | null;
  pm10Value: number | null;
  pm25Value: number | null;
  measuredAt: string | null;
}

export interface AirReport {
  ok: boolean;
  stations: AirStation[];
  fetchedAt: string;
}

type Json = Record<string, unknown>;

async function getJson(url: string, revalidate: number): Promise<Json | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate },
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return (await res.json()) as Json;
  } catch {
    return null;
  }
}

function asArray(json: Json | null, key: string): Json[] {
  const v = json?.[key];
  return Array.isArray(v) ? (v as Json[]) : [];
}

function num(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

function str(v: unknown): string | null {
  return typeof v === 'string' && v.length > 0 ? v : null;
}

async function latestValue(sensorId: number): Promise<{ value: number | null; date: string | null }> {
  const json = await getJson(`${BASE}/data/getData/${sensorId}?size=24`, 1800);
  const rows = asArray(json, 'Lista danych pomiarowych');
  for (const r of rows) {
    const value = num(r['Wartość']);
    if (value !== null) return { value: Math.round(value), date: str(r['Data']) };
  }
  return { value: null, date: null };
}

async function stationDetails(raw: Json): Promise<AirStation | null> {
  const id = num(raw['Identyfikator stacji']);
  if (id === null) return null;

  const [indexJson, sensorsJson] = await Promise.all([
    getJson(`${BASE}/aqindex/getIndex/${id}`, 1800),
    getJson(`${BASE}/station/sensors/${id}`, 86400),
  ]);
  const idx = (indexJson?.['AqIndex'] as Json | undefined) ?? null;
  const sensors = asArray(sensorsJson, 'Lista stanowisk pomiarowych dla podanej stacji');

  // Stacja może mieć kilka stanowisk dla tego samego pyłu – część to stanowiska manualne,
  // które nie podają danych na bieżąco. Próbujemy kolejno, aż któreś zwróci wartość.
  const sensorIds = (code: string) =>
    sensors
      .filter((x) => x['Wskaźnik - kod'] === code)
      .map((x) => num(x['Identyfikator stanowiska']))
      .filter((x): x is number => x !== null);
  const firstValue = async (code: string) => {
    for (const id of sensorIds(code)) {
      const v = await latestValue(id);
      if (v.value !== null) return v;
    }
    return { value: null, date: null };
  };
  const [pm10, pm25] = await Promise.all([firstValue('PM10'), firstValue('PM2.5')]);

  return {
    id,
    name: str(raw['Nazwa stacji']) ?? `Stacja ${id}`,
    city: str(raw['Nazwa miasta']) ?? '',
    street: str(raw['Ulica']),
    index: airLevel(num(idx?.['Wartość indeksu'])),
    pm10: airLevel(num(idx?.['Wartość indeksu dla wskaźnika PM10'])),
    pm25: airLevel(num(idx?.['Wartość indeksu dla wskaźnika PM2.5'])),
    pm10Value: pm10.value,
    pm25Value: pm25.value,
    measuredAt: pm10.date ?? pm25.date ?? str(idx?.['Data danych źródłowych, z których policzono wartość indeksu dla wskaźnika st']),
  };
}

export async function getAirReport(): Promise<AirReport> {
  const fetchedAt = new Date().toISOString();
  const all = await getJson(`${BASE}/station/findAll?page=0&size=500`, 86400);
  const list = asArray(all, 'Lista stacji pomiarowych');
  const wanted = list.filter((s) => (AIR_CITIES as readonly string[]).includes(String(s['Nazwa miasta'] ?? '')));
  if (wanted.length === 0) return { ok: false, stations: [], fetchedAt };

  // maks. 2 stacje na miasto – wystarczy, a oszczędzamy zapytania do GIOŚ
  const perCity = new Map<string, Json[]>();
  for (const s of wanted) {
    const city = String(s['Nazwa miasta']);
    const arr = perCity.get(city) ?? [];
    if (arr.length < 2) arr.push(s);
    perCity.set(city, arr);
  }
  const selected = Array.from(perCity.values()).flat();
  const details = await Promise.all(selected.map(stationDetails));
  const stations = details
    .filter((d): d is AirStation => d !== null)
    .sort((a, b) => AIR_CITIES.indexOf(a.city as (typeof AIR_CITIES)[number]) - AIR_CITIES.indexOf(b.city as (typeof AIR_CITIES)[number]));

  return { ok: stations.some((s) => s.index !== null), stations, fetchedAt };
}

/** Najgorszy (najwyższy) indeks wśród stacji – na pasek na stronie głównej. */
export function worstStation(report: AirReport): AirStation | null {
  let worst: AirStation | null = null;
  for (const s of report.stations) {
    if (!s.index) continue;
    if (!worst || (worst.index && s.index.value > worst.index.value)) worst = s;
  }
  return worst;
}
