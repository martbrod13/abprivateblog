import type { KompasSituation } from './types';

// Kompas „Jak pilne to jest?” – nawigacja po systemie ochrony zdrowia.
// To NIE jest narzędzie diagnostyczne. Każda ścieżka zaczyna się od sygnałów alarmowych.
// Wersja robocza – do weryfikacji przez lekarza.

export const NISOL_INFO =
  'Nocna i świąteczna opieka zdrowotna działa w dni powszednie od 18:00 do 8:00 oraz całą dobę w weekendy i święta. Adres najbliższego punktu podpowie bezpłatna infolinia NFZ: 800 190 590.';

export const kompas: KompasSituation[] = [
  {
    slug: 'dusznosc',
    title: 'Duszność, brak tchu',
    icon: '🫁',
    keywords: ['duszność', 'brak tchu', 'nie mogę oddychać', 'świszczący oddech', 'zadyszka', 'astma'],
    start: 'q1',
    relatedOrgans: ['pluca', 'tchawica-i-oskrzela', 'serce'],
    questions: [
      {
        id: 'q1',
        question: 'Czy występuje którykolwiek z tych objawów?',
        hint: 'Sine usta, nie da się powiedzieć pełnego zdania, ból w klatce piersiowej, splątanie, duszność pojawiła się nagle i jest bardzo silna, lek ratunkowy na astmę nie pomaga.',
        options: [
          { label: 'Tak, przynajmniej jeden', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Jak długo trwa duszność?',
        options: [
          { label: 'Pojawiła się w ciągu ostatnich godzin lub dni (np. z infekcją, gorączką)', next: 'q3' },
          { label: 'Narasta powoli od tygodni lub miesięcy, głównie przy wysiłku', next: 'r-poz' },
        ],
      },
      {
        id: 'q3',
        question: 'Czy duszność się nasila, a do tego jest gorączka powyżej 38,5°C, ból przy oddychaniu albo choroba przewlekła (np. POChP, niewydolność serca)?',
        options: [
          { label: 'Tak', next: 'r-dzis' },
          { label: 'Nie, duszność jest łagodna i stabilna', next: 'r-poz-szybko' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999. Nie jedź samodzielnie samochodem.',
        why: 'Takie objawy mogą oznaczać stan bezpośredniego zagrożenia życia. Liczy się czas.',
        bring: ['listę przyjmowanych leków', 'inhalatory', 'dokument tożsamości'],
      },
      {
        id: 'r-dzis',
        urgency: 'orange',
        title: 'Potrzebna pomoc jeszcze dziś',
        where: 'W godzinach pracy przychodni – lekarz rodzinny (POZ, zadzwoń i powiedz, że to pilne). Poza godzinami – nocna i świąteczna opieka. Jeśli duszność szybko narasta – SOR lub 112.',
        why: 'Nasilająca się duszność z gorączką lub u osoby z chorobą przewlekłą wymaga oceny przez lekarza w ciągu kilku godzin.',
        bring: ['listę leków', 'wyniki wcześniejszych badań (RTG, spirometria)', 'inhalatory'],
        returnIf: ['duszność narasta mimo leczenia', 'pojawia się sinienie ust lub splątanie'],
      },
      {
        id: 'r-poz-szybko',
        urgency: 'yellow',
        title: 'Umów wizytę u lekarza rodzinnego w najbliższych dniach',
        where: 'Lekarz rodzinny (POZ). Jeśli objawy wystąpią w nocy lub w weekend i nie ustępują – nocna i świąteczna opieka.',
        why: 'Łagodna, stabilna duszność przy infekcji zwykle nie jest stanem nagłym, ale powinien ją ocenić lekarz.',
        returnIf: ['duszność się nasila', 'pojawia się wysoka gorączka lub ból w klatce piersiowej'],
      },
      {
        id: 'r-poz',
        urgency: 'yellow',
        title: 'Planowa wizyta – lekarz rodzinny',
        where: 'Lekarz rodzinny (POZ). Może zlecić RTG klatki piersiowej, spirometrię, EKG, badania krwi i skierować do pulmonologa lub kardiologa.',
        why: 'Duszność narastająca powoli może mieć przyczynę w płucach, sercu lub np. w anemii. Warto ją wyjaśnić, zanim się pogłębi.',
        bring: ['listę leków', 'informację o paleniu (ile lat, ile dziennie)', 'wcześniejsze wyniki badań'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'kaszel',
    title: 'Kaszel',
    icon: '😮‍💨',
    keywords: ['kaszel', 'kaszlę', 'flegma', 'plwocina', 'odkrztuszanie', 'suchy kaszel', 'mokry kaszel'],
    start: 'q1',
    relatedOrgans: ['tchawica-i-oskrzela', 'pluca', 'zoladek'],
    questions: [
      {
        id: 'q1',
        question: 'Czy kaszlowi towarzyszy któryś z tych objawów?',
        hint: 'Ciężka duszność, sine usta, odkrztuszanie większej ilości krwi, ból w klatce piersiowej.',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Od jak dawna trwa kaszel?',
        options: [
          { label: 'Krócej niż 3 tygodnie', next: 'q3' },
          { label: '3 tygodnie lub dłużej', next: 'r-poz-dlugi' },
        ],
      },
      {
        id: 'q3',
        question: 'Czy jest wysoka gorączka utrzymująca się ponad 3 dni, duszność albo ból przy głębokim oddechu?',
        options: [
          { label: 'Tak', next: 'r-dzis' },
          { label: 'Nie – to raczej zwykłe przeziębienie', next: 'r-dom' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999.',
        why: 'Ciężka duszność lub krwioplucie mogą oznaczać stan zagrożenia życia.',
      },
      {
        id: 'r-dzis',
        urgency: 'orange',
        title: 'Lekarz jeszcze dziś',
        where: 'Lekarz rodzinny (POZ) – zgłoś, że sprawa jest pilna. Poza godzinami pracy przychodni – nocna i świąteczna opieka.',
        why: 'Wysoka gorączka, duszność lub ból przy oddychaniu mogą świadczyć o zapaleniu płuc – lekarz powinien osłuchać płuca.',
        bring: ['listę leków', 'pomiar temperatury z ostatnich dni'],
        returnIf: ['narasta duszność', 'pojawia się krew w plwocinie'],
      },
      {
        id: 'r-dom',
        urgency: 'green',
        title: 'Najpewniej możesz leczyć się w domu',
        where: 'Odpoczynek, nawadnianie, nawilżanie powietrza. Leki bez recepty – zgodnie z ulotką lub po rozmowie z farmaceutą.',
        why: 'Kaszel przy przeziębieniu jest częsty i zwykle mija sam. Może jednak utrzymywać się nawet kilka tygodni po infekcji.',
        returnIf: [
          'kaszel trwa dłużej niż 3 tygodnie',
          'pojawia się duszność, wysoka gorączka lub krew w plwocinie',
          'czujesz się coraz gorzej zamiast lepiej',
        ],
      },
      {
        id: 'r-poz-dlugi',
        urgency: 'yellow',
        title: 'Umów wizytę u lekarza rodzinnego',
        where: 'Lekarz rodzinny (POZ). Często zleca RTG klatki piersiowej, a w razie potrzeby kieruje do pulmonologa, laryngologa, alergologa lub gastrologa.',
        why: 'Kaszel trwający ponad 3 tygodnie warto wyjaśnić. Przyczyną bywają m.in. astma, refluks, spływanie wydzieliny z nosa, leki na nadciśnienie z grupy inhibitorów ACE, a u palaczy – choroby oskrzeli i płuc.',
        bring: ['listę leków (także na ciśnienie)', 'informację o paleniu', 'wcześniejsze RTG klatki piersiowej, jeśli było robione'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'bol-w-klatce',
    title: 'Ból w klatce piersiowej',
    icon: '💔',
    keywords: ['ból w klatce', 'ból serca', 'ucisk w klatce', 'kłucie', 'pieczenie za mostkiem'],
    start: 'q1',
    relatedOrgans: ['serce', 'pluca', 'aorta', 'zoladek'],
    questions: [
      {
        id: 'q1',
        question: 'Czy ból jest uciskający, piekący lub rozdzierający, trwa dłużej niż kilka minut albo towarzyszy mu duszność, poty, nudności, omdlenie lub promieniowanie do ręki, szczęki czy pleców?',
        hint: 'Przy bólu w klatce piersiowej lepiej zadzwonić niepotrzebnie, niż czekać za długo.',
        options: [
          { label: 'Tak albo nie jestem pewien/pewna', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Czy ból pojawił się nagle, nasila się przy głębokim wdechu i towarzyszy mu duszność lub gorączka?',
        options: [
          { label: 'Tak', next: 'r-sor' },
          { label: 'Nie', next: 'q3' },
        ],
      },
      {
        id: 'q3',
        question: 'Czy ból wyraźnie zmienia się przy ucisku palcem lub ruchu tułowia, a ogólnie czujesz się dobrze?',
        options: [
          { label: 'Tak', next: 'r-poz' },
          { label: 'Nie', next: 'r-sor' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112 – teraz',
        where: 'Numer alarmowy 112 lub 999. Nie prowadź samochodu samodzielnie. Usiądź lub połóż się i czekaj na pomoc.',
        why: 'Takie objawy mogą oznaczać zawał serca, zatorowość płucną lub rozwarstwienie aorty. Każda minuta ma znaczenie.',
      },
      {
        id: 'r-sor',
        urgency: 'orange',
        title: 'Szpitalny Oddział Ratunkowy – dziś',
        where: 'Najbliższy SOR. Jeśli duszność lub ból się nasilają – dzwoń na 112.',
        why: 'Nagły ból nasilający się przy oddychaniu z dusznością wymaga pilnej diagnostyki (m.in. w kierunku odmy, zatorowości płucnej czy zapalenia płuc).',
        bring: ['listę leków', 'dokument tożsamości'],
      },
      {
        id: 'r-poz',
        urgency: 'yellow',
        title: 'Lekarz rodzinny w najbliższych dniach',
        where: 'Lekarz rodzinny (POZ).',
        why: 'Ból zmieniający się przy ucisku i ruchu często pochodzi z mięśni, żeber lub kręgosłupa. Ostateczną ocenę zostaw jednak lekarzowi.',
        returnIf: ['ból staje się uciskający lub promieniuje', 'pojawia się duszność, poty lub omdlenie – wtedy 112'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'goraczka',
    title: 'Gorączka u dorosłego',
    icon: '🌡️',
    keywords: ['gorączka', 'temperatura', 'stan podgorączkowy', 'dreszcze'],
    start: 'q1',
    relatedOrgans: ['pluca'],
    questions: [
      {
        id: 'q1',
        question: 'Czy występuje któryś z tych objawów?',
        hint: 'Sztywność karku, wysypka, która nie blednie po uciśnięciu szklanką, splątanie, ciężka duszność, drgawki.',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Czy gorączka trwa ponad 3 dni, nie spada po lekach albo dotyczy osoby z obniżoną odpornością (np. w trakcie chemioterapii) lub poważną chorobą przewlekłą?',
        options: [
          { label: 'Tak', next: 'r-dzis' },
          { label: 'Nie', next: 'r-dom' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999.',
        why: 'Te objawy mogą świadczyć o ciężkim zakażeniu, które wymaga natychmiastowego leczenia.',
      },
      {
        id: 'r-dzis',
        urgency: 'orange',
        title: 'Lekarz jeszcze dziś',
        where: 'Lekarz rodzinny (POZ) albo – poza godzinami pracy przychodni – nocna i świąteczna opieka.',
        why: 'Długo utrzymująca się gorączka lub gorączka u osoby z grupy ryzyka wymaga zbadania i ustalenia przyczyny.',
        bring: ['zapis temperatur z ostatnich dni', 'listę leków'],
      },
      {
        id: 'r-dom',
        urgency: 'green',
        title: 'Obserwuj w domu',
        where: 'Odpoczynek, dużo płynów, leki przeciwgorączkowe zgodnie z ulotką.',
        why: 'Gorączka przy infekcji jest naturalną reakcją obronną organizmu i u dorosłych zwykle mija w ciągu kilku dni.',
        returnIf: ['gorączka trwa ponad 3 dni', 'pojawia się duszność, ból w klatce lub splątanie', 'nie jesteś w stanie pić'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'krwioplucie',
    title: 'Krew w plwocinie',
    icon: '🩸',
    keywords: ['krwioplucie', 'krew w plwocinie', 'odkrztuszam krew', 'krew przy kaszlu'],
    start: 'q1',
    relatedOrgans: ['pluca', 'tchawica-i-oskrzela'],
    questions: [
      {
        id: 'q1',
        question: 'Czy odkrztuszasz więcej niż kilka smużek krwi (np. łyżkę lub więcej) albo masz przy tym duszność?',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie, to pojedyncze smużki', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Czy krew pojawiła się podczas infekcji z kaszlem i jest to jednorazowe, niewielkie smużki?',
        options: [
          { label: 'Tak', next: 'r-poz' },
          { label: 'Nie / powtarza się / palę lub paliłem(-am) papierosy', next: 'r-poz-szybko' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999.',
        why: 'Większe krwioplucie lub krwioplucie z dusznością to stan nagły.',
      },
      {
        id: 'r-poz-szybko',
        urgency: 'yellow',
        title: 'Lekarz rodzinny – jak najszybciej',
        where: 'Lekarz rodzinny (POZ) w ciągu kilku dni. Zwykle zleca RTG klatki piersiowej i w razie potrzeby kieruje do pulmonologa.',
        why: 'Powtarzające się krwioplucie, zwłaszcza u osób palących, zawsze wymaga diagnostyki.',
        bring: ['informację, ile razy i ile krwi się pojawiło', 'informację o paleniu', 'listę leków (szczególnie przeciwkrzepliwych)'],
        returnIf: ['krwi jest więcej', 'pojawia się duszność – wtedy 112'],
      },
      {
        id: 'r-poz',
        urgency: 'yellow',
        title: 'Powiedz o tym lekarzowi rodzinnemu',
        where: 'Lekarz rodzinny (POZ).',
        why: 'Drobne smużki krwi przy silnym kaszlu w trakcie infekcji zdarzają się, ale lekarz powinien o tym wiedzieć i ocenić, czy potrzebne są badania.',
        returnIf: ['krwioplucie się powtarza lub nasila', 'pojawia się duszność'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'bol-brzucha',
    title: 'Ból brzucha',
    icon: '🫃',
    keywords: ['ból brzucha', 'boli mnie brzuch', 'skurcze', 'ból w podbrzuszu', 'ból w nadbrzuszu'],
    start: 'q1',
    relatedOrgans: ['zoladek', 'jelita', 'watroba', 'trzustka', 'nerki'],
    questions: [
      {
        id: 'q1',
        question: 'Czy występuje któryś z tych objawów?',
        hint: 'Nagły, bardzo silny ból, twardy jak deska brzuch, wymioty krwią lub „fusami”, czarne smoliste stolce, omdlenie.',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Czy ból się nasila (np. w prawym dolnym rogu brzucha), towarzyszy mu gorączka, uporczywe wymioty lub możliwa jest ciąża?',
        options: [
          { label: 'Tak', next: 'r-sor' },
          { label: 'Nie', next: 'q3' },
        ],
      },
      {
        id: 'q3',
        question: 'Jak długo to trwa?',
        options: [
          { label: 'Łagodny ból od kilku godzin, np. po jedzeniu', next: 'r-dom' },
          { label: 'Nawraca od tygodni', next: 'r-poz' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999.',
        why: 'Te objawy mogą oznaczać krwawienie z przewodu pokarmowego lub ostry stan w jamie brzusznej.',
      },
      {
        id: 'r-sor',
        urgency: 'orange',
        title: 'SOR jeszcze dziś',
        where: 'Szpitalny Oddział Ratunkowy. Przy możliwej ciąży – szpitalna izba przyjęć ginekologiczna lub SOR.',
        why: 'Nasilający się ból z gorączką lub wymiotami może wymagać pilnej oceny chirurgicznej (np. zapalenie wyrostka).',
        bring: ['listę leków', 'dokument tożsamości'],
      },
      {
        id: 'r-dom',
        urgency: 'green',
        title: 'Obserwuj w domu',
        where: 'Lekkostrawna dieta, płyny. Leki bez recepty – zgodnie z ulotką.',
        why: 'Łagodne bóle brzucha po jedzeniu często mijają samoistnie.',
        returnIf: ['ból się nasila lub przenosi', 'pojawia się gorączka, wymioty lub krew w stolcu', 'nie mija w ciągu doby'],
      },
      {
        id: 'r-poz',
        urgency: 'yellow',
        title: 'Planowa wizyta u lekarza rodzinnego',
        where: 'Lekarz rodzinny (POZ). W zależności od objawów może skierować do gastrologa, ginekologa, urologa lub chirurga.',
        why: 'Nawracający ból brzucha ma wiele możliwych przyczyn – od żołądka i jelit po narządy rodne i drogi moczowe.',
        bring: ['zapiski: kiedy boli, po czym, gdzie dokładnie', 'listę leków'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'bol-glowy',
    title: 'Ból głowy',
    icon: '🤕',
    keywords: ['ból głowy', 'migrena', 'głowa mnie boli'],
    start: 'q1',
    relatedOrgans: ['mozg'],
    questions: [
      {
        id: 'q1',
        question: 'Czy występuje któryś z tych objawów?',
        hint: 'Nagły ból „jak uderzenie pioruna”, opadający kącik ust, osłabienie ręki lub nogi, zaburzenia mowy lub widzenia, ból po urazie głowy, gorączka ze sztywnością karku.',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie', next: 'q2' },
        ],
      },
      {
        id: 'q2',
        question: 'Czy to nowy rodzaj bólu (np. po 50. roku życia), który nasila się od tygodni albo budzi w nocy?',
        options: [
          { label: 'Tak', next: 'r-poz' },
          { label: 'Nie, to znany mi typ bólu', next: 'r-dom' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999. Zapamiętaj godzinę początku objawów.',
        why: 'Takie objawy mogą oznaczać udar mózgu lub krwawienie wewnątrzczaszkowe – leczenie trzeba rozpocząć jak najszybciej.',
      },
      {
        id: 'r-poz',
        urgency: 'yellow',
        title: 'Lekarz rodzinny w najbliższych dniach',
        where: 'Lekarz rodzinny (POZ), w razie potrzeby skierowanie do neurologa.',
        why: 'Nowy, narastający ból głowy powinien zostać oceniony przez lekarza.',
        bring: ['dzienniczek bólu: kiedy, jak długo, co pomaga', 'pomiary ciśnienia'],
      },
      {
        id: 'r-dom',
        urgency: 'green',
        title: 'Możesz zostać w domu',
        where: 'Odpoczynek, nawodnienie, leki przeciwbólowe zgodnie z ulotką.',
        why: 'Znany, typowy dla Ciebie ból głowy zwykle nie jest stanem nagłym.',
        returnIf: ['ból jest inny niż zwykle lub najsilniejszy w życiu', 'leki przeciwbólowe potrzebne są częściej niż kilka razy w miesiącu'],
      },
    ],
    reviewed: false,
  },
  {
    slug: 'poza-godzinami',
    title: 'Potrzebuję lekarza w nocy lub w weekend',
    icon: '🌙',
    keywords: ['noc', 'weekend', 'święta', 'recepta', 'nocna pomoc', 'dyżur'],
    start: 'q1',
    questions: [
      {
        id: 'q1',
        question: 'Czy to stan zagrożenia życia (ciężka duszność, ból w klatce, utrata przytomności, objawy udaru, ciężki uraz)?',
        options: [
          { label: 'Tak', next: 'r-112' },
          { label: 'Nie, ale nie mogę czekać do otwarcia przychodni', next: 'r-nisol' },
        ],
      },
    ],
    results: [
      {
        id: 'r-112',
        urgency: 'red',
        title: 'Dzwoń na 112',
        where: 'Numer alarmowy 112 lub 999.',
        why: 'W stanie zagrożenia życia nie szukaj przychodni – wezwij pomoc.',
      },
      {
        id: 'r-nisol',
        urgency: 'orange',
        title: 'Nocna i świąteczna opieka zdrowotna',
        where:
          'Punkt nocnej i świątecznej opieki – nie trzeba skierowania ani rejonizacji. Adres najbliższego punktu: infolinia NFZ 800 190 590 (bezpłatna, całodobowa).',
        why: 'Działa, gdy przychodnia POZ jest zamknięta: w dni powszednie 18:00–8:00 i całą dobę w weekendy oraz święta. Lekarz może tam wystawić e-receptę lub skierowanie.',
        bring: ['dokument tożsamości', 'listę leków'],
      },
    ],
    reviewed: false,
  },
];

export function getSituation(slug: string): KompasSituation | undefined {
  return kompas.find((s) => s.slug === slug);
}
