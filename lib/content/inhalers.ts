// Instrukcje używania inhalatorów – ogólne zasady dla typów urządzeń.
// Wersja robocza – do weryfikacji przez lekarza. Zawsze obowiązuje ulotka konkretnego leku.

export type BreathStyle = 'slow' | 'fast';

export interface InhalerStep {
  icon: string;
  title: string;
  detail: string;
  mistake?: string;
}

export interface Inhaler {
  id: string;
  name: string;
  short: string;
  recognize: string;
  examples?: string;
  breath: BreathStyle;
  breathNote: string;
  steps: InhalerStep[];
  reviewed: boolean;
}

const EXHALE_AWAY: InhalerStep = {
  icon: '😮‍💨',
  title: 'Zrób spokojny, pełny wydech – z dala od inhalatora',
  detail: 'Wypuść powietrze, ile wygodnie możesz. Nie dmuchaj do ustnika.',
  mistake: 'Wydech do ustnika – wilgoć z oddechu zbija proszek lub rozprasza dawkę.',
};

const HOLD: InhalerStep = {
  icon: '⏸',
  title: 'Wstrzymaj oddech',
  detail: 'Odsuń inhalator od ust i wstrzymaj oddech na kilka sekund (najlepiej ok. 5–10, jeśli możesz), potem spokojnie wydychaj nosem.',
  mistake: 'Natychmiastowy wydech – lek nie zdąży osiąść w oskrzelach.',
};

const RINSE: InhalerStep = {
  icon: '💧',
  title: 'Jeśli lek zawiera steryd – wypłucz usta',
  detail: 'Przepłucz usta i gardło wodą i wypluj ją. To zmniejsza ryzyko chrypki i grzybicy jamy ustnej.',
  mistake: 'Brak płukania po leku ze sterydem.',
};

export const inhalers: Inhaler[] = [
  {
    id: 'aerozol',
    name: 'Inhalator ciśnieniowy (aerozol)',
    short: 'Metalowy pojemnik w plastikowej obudowie. Po naciśnięciu uwalnia chmurkę leku.',
    recognize: 'Pojemnik wkładany w obudowę w kształcie litery L, z nasadką na ustnik. Przy naciśnięciu słychać „psyknięcie”.',
    breath: 'slow',
    breathNote: 'Wdech powolny i głęboki – trwający ok. 3–5 sekund. Naciśnij pojemnik na samym początku wdechu.',
    steps: [
      {
        icon: '🧢',
        title: 'Zdejmij nasadkę i sprawdź ustnik',
        detail: 'Upewnij się, że w ustniku nic nie ma. Nowy inhalator lub nieużywany od kilku dni może wymagać „przygotowania” – kilku rozpyleń w powietrze, zgodnie z ulotką.',
      },
      {
        icon: '🫨',
        title: 'Wstrząśnij inhalatorem',
        detail: 'Kilka razy energicznie, jeśli zaleca to ulotka (dotyczy większości aerozoli).',
        mistake: 'Brak wstrząśnięcia – dawka może być za mała lub za duża.',
      },
      {
        icon: '😮‍💨',
        title: 'Zrób spokojny, pełny wydech',
        detail: 'Wypuść powietrze z dala od inhalatora.',
        mistake: 'Brak wydechu przed inhalacją – zostaje mniej miejsca na lek.',
      },
      {
        icon: '👄',
        title: 'Obejmij ustnik ustami',
        detail: 'Trzymaj inhalator pionowo, pojemnikiem do góry. Szczelnie obejmij ustnik wargami, głowa lekko odchylona.',
      },
      {
        icon: '🌬',
        title: 'Zacznij powolny wdech i naciśnij pojemnik',
        detail: 'Na początku wdechu naciśnij pojemnik raz i kontynuuj powolny, głęboki wdech przez 3–5 sekund.',
        mistake: 'Naciśnięcie przed wdechem albo pod jego koniec, zbyt gwałtowny wdech – lek osiada w gardle.',
      },
      HOLD,
      {
        icon: '⏱',
        title: 'Kolejna dawka – po chwili',
        detail: 'Jeśli lekarz zalecił dwie dawki, odczekaj ok. 30–60 sekund i powtórz kroki od wstrząśnięcia.',
        mistake: 'Dwa naciśnięcia w jednym wdechu.',
      },
      RINSE,
    ],
    reviewed: false,
  },
  {
    id: 'komora',
    name: 'Aerozol z komorą inhalacyjną (spejser)',
    short: 'Plastikowa komora zakładana na inhalator ciśnieniowy. Ułatwia przyjęcie leku, gdy trudno zgrać wdech z naciśnięciem.',
    recognize: 'Przezroczysta lub kolorowa „tuba” z ustnikiem albo maską, do której wkłada się aerozol.',
    breath: 'slow',
    breathNote: 'Powolny, głęboki wdech – albo kilka spokojnych oddechów przez ustnik, jeśli głęboki wdech jest trudny.',
    steps: [
      { icon: '🧢', title: 'Zdejmij nasadkę z aerozolu', detail: 'Sprawdź, czy komora jest czysta i sucha.' },
      { icon: '🫨', title: 'Wstrząśnij aerozolem', detail: 'Jeśli zaleca to ulotka.' },
      { icon: '🔗', title: 'Włóż aerozol do komory', detail: 'Ustnik inhalatora w otwór komory, pojemnikiem do góry.' },
      { icon: '😮‍💨', title: 'Zrób spokojny wydech', detail: 'Z dala od komory.' },
      { icon: '👄', title: 'Obejmij ustnik komory ustami', detail: 'Szczelnie, albo przyłóż maskę tak, by przylegała do twarzy.' },
      {
        icon: '🌬',
        title: 'Naciśnij raz i oddychaj',
        detail: 'Naciśnij pojemnik jeden raz, a potem weź powolny, głęboki wdech albo 4–5 spokojnych oddechów przez komorę.',
        mistake: 'Kilka naciśnięć naraz do komory – lek osiada na jej ściankach.',
      },
      HOLD,
      {
        icon: '🧼',
        title: 'Dbaj o komorę',
        detail: 'Myj ją zgodnie z instrukcją producenta i zostaw do wyschnięcia na powietrzu – bez wycierania ściereczką.',
      },
      RINSE,
    ],
    reviewed: false,
  },
  {
    id: 'proszek-obrotowy',
    name: 'Inhalator proszkowy obrotowy',
    short: 'Proszek dawkowany przez przekręcenie podstawy inhalatora tam i z powrotem.',
    recognize: 'Walec z nakręcaną nasadką i kolorowym pokrętłem u dołu. Po przekręceniu słychać kliknięcie.',
    examples: 'np. typu Turbuhaler',
    breath: 'fast',
    breathNote: 'Wdech mocny i szybki od samego początku, a potem jak najgłębszy. Proszek „uwalnia się” tylko przy silnym wdechu.',
    steps: [
      { icon: '🧢', title: 'Odkręć nasadkę', detail: 'Trzymaj inhalator pionowo, pokrętłem w dół.' },
      {
        icon: '🔄',
        title: 'Przygotuj dawkę',
        detail: 'Przekręć pokrętło do oporu w jedną stronę, a potem z powrotem, aż usłyszysz kliknięcie.',
        mistake: 'Przekręcanie inhalatora trzymanego poziomo lub do góry nogami – dawka może się nie odmierzyć.',
      },
      EXHALE_AWAY,
      { icon: '👄', title: 'Obejmij ustnik ustami', detail: 'Szczelnie, nie zasłaniając ustnika zębami ani językiem.' },
      {
        icon: '💨',
        title: 'Weź mocny, szybki i głęboki wdech',
        detail: 'Od pierwszej chwili wdychaj zdecydowanie i szybko, a potem jak najgłębiej. Możesz nie poczuć smaku leku – to normalne.',
        mistake: 'Słaby, powolny wdech – proszek nie trafia do płuc.',
      },
      HOLD,
      { icon: '🧢', title: 'Zakręć nasadkę', detail: 'Chroń proszek przed wilgocią. Sprawdzaj okienko licznika dawek.' },
      RINSE,
    ],
    reviewed: false,
  },
  {
    id: 'proszek-dysk',
    name: 'Inhalator proszkowy z dźwignią lub wieczkiem',
    short: 'Dawka ładuje się po otwarciu wieczka albo przesunięciu dźwigni.',
    recognize: 'Płaskie, okrągłe lub podłużne urządzenie z licznikiem dawek. Otwierasz je kciukiem do kliknięcia.',
    examples: 'np. typu Diskus lub Ellipta',
    breath: 'fast',
    breathNote: 'Wdech zdecydowany i głęboki. W niektórych modelach zalecany jest wdech długi i równy – sprawdź w ulotce.',
    steps: [
      {
        icon: '👍',
        title: 'Otwórz i przygotuj dawkę',
        detail: 'Otwórz wieczko lub przesuń dźwignię do końca, aż usłyszysz kliknięcie – licznik dawek zmniejszy się o jeden.',
        mistake: 'Otwieranie i zamykanie „na próbę” – to marnuje dawki.',
      },
      { icon: '↔️', title: 'Trzymaj poziomo', detail: 'Nie potrząsaj inhalatorem i nie odwracaj go po przygotowaniu dawki.' },
      EXHALE_AWAY,
      { icon: '👄', title: 'Obejmij ustnik ustami', detail: 'Szczelnie. Nie zasłaniaj palcami otworów wentylacyjnych.' },
      {
        icon: '💨',
        title: 'Weź zdecydowany, głęboki wdech',
        detail: 'Wdychaj przez usta mocno i głęboko (lub długo i równo – jeśli tak mówi ulotka).',
        mistake: 'Wdech nosem albo zbyt słaby wdech.',
      },
      HOLD,
      { icon: '🔒', title: 'Zamknij inhalator', detail: 'Zamknij wieczko lub przesuń osłonę z powrotem.' },
      RINSE,
    ],
    reviewed: false,
  },
  {
    id: 'kapsulki',
    name: 'Inhalator kapsułkowy',
    short: 'Do inhalatora wkłada się kapsułkę z proszkiem, którą przebija się przed wdechem.',
    recognize: 'Małe urządzenie z otwieraną komorą na kapsułkę i przyciskami po bokach. Kapsułki są w osobnym blistrze.',
    breath: 'fast',
    breathNote: 'Wdech szybki i głęboki – powinieneś usłyszeć lub poczuć „furkotanie” kapsułki.',
    steps: [
      {
        icon: '💊',
        title: 'Włóż kapsułkę do komory',
        detail: 'Wyjmij kapsułkę z blistra tuż przed użyciem (suchymi rękami) i włóż do komory. Zamknij ustnik do kliknięcia.',
        mistake: 'Połknięcie kapsułki – kapsułki są wyłącznie do inhalatora!',
      },
      {
        icon: '👆',
        title: 'Przebij kapsułkę',
        detail: 'Trzymając inhalator pionowo, naciśnij przyciski boczne do końca jeden raz i puść.',
      },
      EXHALE_AWAY,
      { icon: '👄', title: 'Obejmij ustnik ustami', detail: 'Szczelnie, głowa lekko odchylona.' },
      {
        icon: '💨',
        title: 'Weź szybki, głęboki wdech',
        detail: 'Kapsułka powinna zawibrować – usłyszysz charakterystyczny furkot.',
        mistake: 'Brak furkotu – zwykle oznacza za słaby wdech albo źle włożoną kapsułkę.',
      },
      HOLD,
      {
        icon: '🔍',
        title: 'Sprawdź kapsułkę',
        detail: 'Otwórz komorę – jeśli w kapsułce został proszek, powtórz wdech. Pustą kapsułkę wyrzuć.',
        mistake: 'Zostawianie zużytej kapsułki w inhalatorze.',
      },
      RINSE,
    ],
    reviewed: false,
  },
  {
    id: 'mgielka',
    name: 'Inhalator „miękkiej mgiełki”',
    short: 'Uwalnia powoli chmurkę leku w płynie – łatwiej zgrać ją z wdechem niż w aerozolu.',
    recognize: 'Podłużny inhalator z przezroczystą podstawą, którą się przekręca, i przyciskiem dozującym z boku.',
    examples: 'np. typu Respimat',
    breath: 'slow',
    breathNote: 'Wdech powolny i głęboki, rozpoczęty razem z naciśnięciem przycisku.',
    steps: [
      { icon: '🧩', title: 'Przy pierwszym użyciu złóż inhalator', detail: 'Włóż wkład i przygotuj urządzenie dokładnie według ulotki.' },
      {
        icon: '🔄',
        title: 'Przekręć podstawę',
        detail: 'Przy zamkniętym wieczku przekręć przezroczystą podstawę o pół obrotu, aż kliknie.',
      },
      { icon: '🧢', title: 'Otwórz wieczko', detail: 'Do końca.' },
      { icon: '😮‍💨', title: 'Zrób spokojny wydech', detail: 'Z dala od inhalatora.' },
      { icon: '👄', title: 'Obejmij ustnik ustami', detail: 'Nie zasłaniaj otworów wentylacyjnych.' },
      {
        icon: '🌬',
        title: 'Powolny wdech i naciśnij przycisk',
        detail: 'Zacznij powolny, głęboki wdech i w tym samym momencie naciśnij przycisk dozujący. Kontynuuj wdech.',
        mistake: 'Szybki, gwałtowny wdech lub naciśnięcie przycisku bez wdechu.',
      },
      HOLD,
      { icon: '🔒', title: 'Zamknij wieczko', detail: 'Do następnej dawki.' },
    ],
    reviewed: false,
  },
];

export const generalTips = [
  'Zabierz inhalator na wizytę i pokaż lekarzowi, pielęgniarce lub farmaceucie, jak go używasz – to najlepszy sposób na wyłapanie błędów.',
  'Sprawdzaj licznik dawek i nie czekaj, aż inhalator będzie zupełnie pusty.',
  'Lek „ratunkowy” noś zawsze przy sobie, jeśli lekarz go przepisał.',
  'Jeśli trudno Ci zgrać wdech z naciśnięciem aerozolu – zapytaj o komorę inhalacyjną lub inny typ inhalatora.',
];
