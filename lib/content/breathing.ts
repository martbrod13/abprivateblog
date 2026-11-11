// Ćwiczenia w Trenerze oddechu. Wersja robocza – do weryfikacji przez lekarza.

export interface BreathPhase {
  kind: 'in' | 'out';
  label: string;
  sub: string;
  seconds: number;
}

export interface BreathExercise {
  id: string;
  name: string;
  short: string;
  forWhom: string;
  phases: BreathPhase[];
  steps: string[];
  reviewed: boolean;
}

export const exercises: BreathExercise[] = [
  {
    id: 'przepona',
    name: 'Oddech przeponowy',
    short: 'Podstawa – uczy oddychać „brzuchem”, a nie górą klatki piersiowej.',
    forWhom: 'Dla każdego. Pomocny przy chorobach płuc i jako codzienny trening oddechu.',
    phases: [
      { kind: 'in', label: 'Wdech nosem', sub: 'brzuch powoli się unosi', seconds: 4 },
      { kind: 'out', label: 'Wydech ustami', sub: 'spokojnie, brzuch opada', seconds: 6 },
    ],
    steps: [
      'Usiądź wygodnie albo połóż się z ugiętymi kolanami.',
      'Jedną dłoń połóż na klatce piersiowej, drugą na brzuchu.',
      'Przy wdechu unosić się ma dłoń na brzuchu – ta na klatce zostaje prawie nieruchoma.',
      'Wydychaj wolniej, niż wdychasz.',
    ],
    reviewed: false,
  },
  {
    id: 'usta',
    name: 'Oddech przez zasznurowane usta',
    short: 'Wydłużony wydech przez lekko złączone wargi – jak przy zdmuchiwaniu świeczki.',
    forWhom: 'Szczególnie dla osób z POChP i rozedmą – pomaga przy duszności wysiłkowej.',
    phases: [
      { kind: 'in', label: 'Wdech nosem', sub: 'spokojnie, bez wysiłku', seconds: 2 },
      { kind: 'out', label: 'Wydech przez usta', sub: 'wargi jak do gwizdania, powoli', seconds: 4 },
    ],
    steps: [
      'Rozluźnij ramiona i szyję.',
      'Weź spokojny wdech nosem, licząc do dwóch.',
      'Złącz wargi tak, jakbyś chciał(a) gwizdać lub zdmuchnąć świeczkę.',
      'Wydychaj powoli przez usta, licząc do czterech – nie wypychaj powietrza na siłę.',
    ],
    reviewed: false,
  },
  {
    id: 'spokoj',
    name: 'Spokojny oddech – 6 na minutę',
    short: 'Równy, wolny rytm, który pomaga wyciszyć się przy stresie i przed snem.',
    forWhom: 'Przy stresie, napięciu, przed snem.',
    phases: [
      { kind: 'in', label: 'Wdech', sub: 'nosem, powoli', seconds: 5 },
      { kind: 'out', label: 'Wydech', sub: 'nosem lub ustami, równo', seconds: 5 },
    ],
    steps: [
      'Usiądź prosto, rozluźnij ramiona.',
      'Oddychaj w rytmie animacji – bez wstrzymywania oddechu.',
      'Jeśli tempo jest za wolne, oddychaj płycej, ale zachowaj rytm.',
    ],
    reviewed: false,
  },
];
