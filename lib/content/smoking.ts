// Palenie i płuca: oś czasu po rzuceniu palenia (na podstawie WHO), test „czy zrobić spirometrię”
// i miejsca, gdzie szukać pomocy. Wersja robocza – do weryfikacji przez lekarza.

export interface QuitMilestone {
  /** czas od rzucenia palenia w minutach */
  minutes: number;
  label: string;
  text: string;
}

const H = 60;
const D = 24 * H;

export const milestones: QuitMilestone[] = [
  { minutes: 20, label: '20 minut', text: 'Tętno i ciśnienie tętnicze zaczynają spadać.' },
  { minutes: 12 * H, label: '12 godzin', text: 'Poziom tlenku węgla (czadu z dymu) we krwi wraca do normy.' },
  { minutes: 14 * D, label: '2–12 tygodni', text: 'Poprawia się krążenie i rośnie wydolność płuc.' },
  { minutes: 30 * D, label: '1–9 miesięcy', text: 'Zmniejsza się kaszel i duszność. Rzęski w oskrzelach odzyskują sprawność i lepiej oczyszczają drogi oddechowe.' },
  { minutes: 365 * D, label: '1 rok', text: 'Ryzyko choroby wieńcowej spada mniej więcej o połowę w porównaniu z osobą, która dalej pali.' },
  { minutes: 5 * 365 * D, label: '5 lat', text: 'Ryzyko udaru mózgu zaczyna zbliżać się do poziomu osoby niepalącej (w ciągu 5–15 lat).' },
  { minutes: 10 * 365 * D, label: '10 lat', text: 'Ryzyko raka płuca spada do około połowy ryzyka osoby palącej. Maleje też ryzyko raka jamy ustnej, gardła, przełyku, pęcherza i trzustki.' },
  { minutes: 15 * 365 * D, label: '15 lat', text: 'Ryzyko choroby wieńcowej jest takie jak u osoby, która nigdy nie paliła.' },
];

export const spiroSymptoms = [
  'kaszlę przez większość dni od kilku miesięcy',
  'odkrztuszam plwocinę, zwłaszcza rano',
  'mam zadyszkę przy wchodzeniu po schodach lub szybszym marszu',
  'zdarza mi się świszczący oddech',
  'często mam infekcje „schodzące na oskrzela”',
  'męczę się szybciej niż rówieśnicy',
];

export const spiroExposures = [
  'pracuję lub pracowałem(-am) w pyle, dymie lub oparach (np. kopalnia, huta, budowa, chemia)',
  'w domu ogrzewam piecem na węgiel lub drewno',
  'regularnie przebywam w dymie tytoniowym innych osób',
];

export const quitHelp = [
  {
    title: 'Telefoniczna Poradnia Pomocy Palącym',
    text: 'Bezpłatne wsparcie specjalistów, także w kryzysie po rzuceniu. Poniedziałek–piątek 9:00–21:00, sobota 9:00–15:00.',
    phone: '801 108 108',
    phone2: '22 211 80 15',
    url: 'https://jakrzucicpalenie.pl/',
  },
  {
    title: 'Lekarz rodzinny lub pulmonolog',
    text: 'Leki wspomagające rzucanie palenia wyraźnie zwiększają szanse na sukces. Lekarz dobierze je do Twojego zdrowia.',
  },
  {
    title: 'Poradnie pomocy palącym',
    text: 'Specjalistyczne poradnie przy Narodowym Instytucie Onkologii przyjmują bez skierowania. Konsultanci infolinii podpowiedzą, gdzie jest najbliższa poradnia.',
  },
];
