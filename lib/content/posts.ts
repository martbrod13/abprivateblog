import type { Post } from './types';

// Wpisy „Z gabinetu”. Wersja robocza – do weryfikacji i ewentualnego
// przeredagowania przez lek. Arkadiusza Brodowskiego (to mają być jego słowa).
// Nagranie audio: wrzuć plik mp3 do /public/audio i ustaw pole `audio`, np. '/audio/kaszel.mp3'.

export const posts: Post[] = [
  {
    slug: 'kaszel-po-infekcji',
    title: 'Infekcja minęła, a kaszel został. Czy to normalne?',
    question: 'Przeziębienie mam za sobą od dwóch tygodni, czuję się dobrze, ale wciąż kaszlę. Czy powinienem się martwić?',
    date: '2026-11-06',
    level: 'podstawy',
    tags: ['kaszel', 'infekcje'],
    short: [
      'Kaszel po infekcji wirusowej często utrzymuje się 3, a nawet do 8 tygodni – drogi oddechowe potrzebują czasu, żeby się wygoić.',
      'Jeśli czujesz się dobrze, nie masz gorączki ani duszności, a kaszel stopniowo słabnie – zwykle wystarczy cierpliwość.',
      'Do lekarza warto pójść, gdy kaszel trwa ponad 3 tygodnie, nasila się, pojawia się duszność, krew w plwocinie lub gorączka.',
    ],
    sections: [
      {
        heading: 'Dlaczego kaszel zostaje dłużej niż infekcja',
        paragraphs: [
          'Wirus uszkadza nabłonek wyściełający oskrzela. Zanim się odbuduje, drogi oddechowe są nadwrażliwe – reagują kaszlem na zimne powietrze, rozmowę, śmiech czy dym.',
          'To dlatego kaszel bywa najbardziej uporczywą „pamiątką” po przeziębieniu. Lekarze nazywają go kaszlem poinfekcyjnym.',
        ],
      },
      {
        heading: 'Co możesz zrobić sam',
        paragraphs: ['Najważniejsze jest danie drogom oddechowym spokoju:'],
        list: [
          'nawilżaj powietrze w mieszkaniu, szczególnie w sezonie grzewczym',
          'pij dużo płynów',
          'unikaj dymu tytoniowego – także biernego palenia',
          'nie łącz leków hamujących kaszel z wykrztuśnymi',
        ],
      },
      {
        heading: 'Kiedy kaszel to sygnał, żeby iść do lekarza',
        paragraphs: [
          'Kaszel trwający dłużej niż 3 tygodnie warto pokazać lekarzowi rodzinnemu. Po 8 tygodniach mówimy już o kaszlu przewlekłym – jego przyczyną bywają m.in. astma, refluks, spływanie wydzieliny z nosa do gardła albo leki. U osób palących szczególnie ważne jest wykluczenie chorób oskrzeli i płuc.',
        ],
      },
    ],
    redFlags: ['duszność', 'krew w plwocinie', 'gorączka, która wraca', 'ból w klatce piersiowej', 'niezamierzone chudnięcie'],
    relatedOrgans: ['tchawica-i-oskrzela', 'pluca'],
    reviewed: false,
  },
  {
    slug: 'spirometria-jak-sie-przygotowac',
    title: 'Spirometria – jak się przygotować i co z niej wynika',
    question: 'Dostałam skierowanie na spirometrię. Czy to boli i jak się do niej przygotować?',
    date: '2026-11-06',
    level: 'dociekliwi',
    tags: ['badania', 'astma', 'POChP'],
    short: [
      'Spirometria jest bezbolesna – polega na mocnym wydmuchiwaniu powietrza przez ustnik.',
      'Przed badaniem nie pal, nie jedz obfitego posiłku i ubierz się w coś luźnego.',
      'O odstawieniu leków wziewnych przed badaniem decyduje lekarz – zapytaj go przy wystawianiu skierowania.',
    ],
    sections: [
      {
        heading: 'Na czym polega badanie',
        paragraphs: [
          'Siedzisz, masz zatkany nos specjalnym klipsem i oddychasz przez ustnik połączony ze spirometrem. Na polecenie osoby wykonującej badanie bierzesz jak najgłębszy wdech, a potem wydmuchujesz powietrze najmocniej i najdłużej, jak potrafisz. Próbę powtarza się kilka razy.',
          'Czasem wykonuje się też tzw. próbę rozkurczową: po pierwszej części podaje się lek rozszerzający oskrzela i po kilkunastu minutach badanie się powtarza. To pomaga odróżnić np. astmę od POChP.',
        ],
      },
      {
        heading: 'Jak się przygotować',
        paragraphs: ['Dobre przygotowanie sprawia, że wynik jest wiarygodny:'],
        list: [
          'nie pal papierosów co najmniej kilka godzin przed badaniem',
          'unikaj obfitego posiłku i intensywnego wysiłku tuż przed badaniem',
          'załóż luźne ubranie, które nie uciska klatki piersiowej i brzucha',
          'zapytaj lekarza, czy i kiedy odstawić leki wziewne – nie rób tego na własną rękę',
          'zabierz ze sobą listę leków i wcześniejsze wyniki spirometrii',
        ],
      },
      {
        heading: 'Co mówi wynik',
        paragraphs: [
          'Dwa najważniejsze parametry to FEV1 – ile powietrza wydmuchasz w pierwszej sekundzie, i FVC – ile w sumie. Ich stosunek pokazuje, czy oskrzela są zwężone. Wynik zawsze interpretuje lekarz, biorąc pod uwagę wiek, wzrost, płeć i objawy.',
        ],
      },
    ],
    relatedOrgans: ['pluca', 'tchawica-i-oskrzela'],
    tool: {
      href: '/palenie#spirometria',
      label: 'Czy powinienem zrobić spirometrię?',
      text: 'Kilka pytań, które pomogą zdecydować, czy porozmawiać z lekarzem o badaniu.',
    },
    reviewed: false,
  },
  {
    slug: 'bledy-przy-inhalatorze',
    title: 'Najczęstsze błędy przy używaniu inhalatora',
    question: 'Biorę inhalator od miesięcy, a duszność dalej wraca. Czy to znaczy, że lek nie działa?',
    date: '2026-11-06',
    level: 'podstawy',
    tags: ['astma', 'POChP', 'leki'],
    short: [
      'Bardzo często problemem nie jest lek, tylko technika inhalacji.',
      'Każdy typ inhalatora używa się trochę inaczej – poproś lekarza, pielęgniarkę lub farmaceutę, żeby sprawdzili, jak to robisz.',
      'Po lekach wziewnych ze sterydem płucz usta wodą.',
    ],
    sections: [
      {
        heading: 'Dlaczego technika ma takie znaczenie',
        paragraphs: [
          'Lek wziewny działa tylko wtedy, gdy trafi do oskrzeli. Przy złej technice większość dawki zostaje w ustach i gardle – a pacjent ma wrażenie, że leczenie nie pomaga.',
        ],
      },
      {
        heading: 'Błędy, które widzę najczęściej',
        paragraphs: ['Najczęściej powtarzające się problemy to:'],
        list: [
          'brak spokojnego, pełnego wydechu przed inhalacją',
          'zbyt słaby wdech przy inhalatorach proszkowych albo zbyt gwałtowny przy aerozolowych',
          'naciśnięcie inhalatora aerozolowego za wcześnie lub za późno względem wdechu',
          'brak wstrzymania oddechu po inhalacji (zwykle przez kilka–kilkanaście sekund, jeśli to możliwe)',
          'niewstrząśnięcie inhalatora aerozolowego, gdy wymaga tego ulotka',
          'brak płukania ust po leku zawierającym steryd',
        ],
      },
      {
        heading: 'Co możesz zrobić',
        paragraphs: [
          'Weź inhalator na najbliższą wizytę i pokaż, jak go używasz. Jeśli masz trudność z koordynacją wdechu i naciśnięcia, zapytaj o komorę inhalacyjną (spejser) albo inny rodzaj inhalatora.',
        ],
      },
    ],
    redFlags: ['duszność, w której lek ratunkowy nie pomaga – dzwoń na 112'],
    relatedOrgans: ['tchawica-i-oskrzela', 'pluca'],
    tool: {
      href: '/inhalatory',
      label: 'Instrukcja inhalatorów',
      text: 'Wybierz swój inhalator, przejdź kroki i sprawdź swoją technikę.',
    },
    reviewed: false,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
