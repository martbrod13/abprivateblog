// Wspólne typy treści strony.
// Każda treść medyczna ma pole `reviewed` – dopóki lekarz jej nie sprawdzi,
// strona wyświetla informację „czeka na weryfikację”.

export type Urgency = 'red' | 'orange' | 'yellow' | 'green';

export type Level = 'podstawy' | 'dociekliwi';

export type SystemId =
  | 'oddechowy'
  | 'krazenia'
  | 'pokarmowy'
  | 'nerwowy'
  | 'moczowy'
  | 'hormonalny';

export interface BodySystem {
  id: SystemId;
  name: string;
  short: string;
  color: string;
}

export interface OrganConnection {
  slug: string;
  why: string;
}

export interface Organ {
  slug: string;
  name: string;
  latin: string;
  systems: SystemId[];
  /** Krótki podpis pod kafelkiem */
  tagline: string;
  /** Co to jest – jedno, dwa zdania */
  what: string;
  /** Co robi – poziom „podstawy” */
  does: string[];
  /** Dla dociekliwych – akapity */
  deep: string[];
  connections: OrganConnection[];
  fact: string;
  care: string[];
  trouble: {
    /** Objawy, które mogą wiązać się z tym narządem (bez diagnozowania) */
    signs: string[];
    /** Sygnały alarmowe – od razu 112 / SOR */
    redFlags: string[];
    firstStep: string;
    specialists: string[];
  };
  reviewed: boolean;
}

export interface KompasOption {
  label: string;
  /** id kolejnego pytania albo wyniku */
  next: string;
}

export interface KompasQuestion {
  id: string;
  question: string;
  hint?: string;
  options: KompasOption[];
}

export interface KompasResult {
  id: string;
  urgency: Urgency;
  title: string;
  where: string;
  why: string;
  bring?: string[];
  returnIf?: string[];
}

export interface KompasSituation {
  slug: string;
  title: string;
  icon: string;
  keywords: string[];
  start: string;
  questions: KompasQuestion[];
  results: KompasResult[];
  relatedOrgans?: string[];
  reviewed: boolean;
}

export interface ComparisonRow {
  label: string;
  a: string;
  b: string;
}

export interface Comparison {
  slug: string;
  title: string;
  a: string;
  b: string;
  level: Level;
  intro: string;
  rows: ComparisonRow[];
  takeaway: string;
  whenDoctor: string[];
  redFlag?: string;
  relatedOrgans?: string[];
  reviewed: boolean;
}

export interface PostSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Post {
  slug: string;
  title: string;
  question: string;
  date: string;
  level: Level;
  tags: string[];
  /** Wersja „w 30 sekund” */
  short: string[];
  sections: PostSection[];
  redFlags?: string[];
  /** Ścieżka do nagrania audio w /public/audio – opcjonalnie */
  audio?: string;
  relatedOrgans?: string[];
  /** link do narzędzia na stronie, np. instrukcji inhalatorów */
  tool?: { href: string; label: string; text: string };
  reviewed: boolean;
}

export interface Place {
  name: string;
  street: string;
  postal: string;
  city: string;
  kind: string;
  note?: string;
}

export interface Doctor {
  title: string;
  firstName: string;
  lastName: string;
  specialties: string[];
  pwz: string;
  pwzConfirmed: boolean;
  bookingUrl: string;
  /** zdjęcie w /public, np. '/lekarz/arkadiusz-brodowski.jpg' */
  photo?: string;
  onlineConsultations: boolean;
  intro: string;
  about: string[];
  helpsWith: string[];
  places: Place[];
}
