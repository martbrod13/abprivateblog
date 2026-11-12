export const site = {
  name: 'Oddech i Ciało',
  tagline: 'Strona lek. Arkadiusza Brodowskiego – pulmonologa i internisty',
  description:
    'Jak działa nasz organizm, gdzie szukać pomocy, gdy coś się dzieje, i czym różnią się podobne objawy. Edukacyjna strona lek. Arkadiusza Brodowskiego, pulmonologa i internisty.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  tipPhone: '800 190 590',
};

export const nav = [
  { href: '/do-kogo', label: 'Do kogo z tym?' },
  { href: '/pierwsza-pomoc', label: 'Pierwsza pomoc' },
  { href: '/kompas', label: 'Kompas' },
  { href: '/atlas', label: 'Atlas ciała' },
  { href: '/czym-sie-rozni', label: 'Porównania' },
  { href: '/z-gabinetu', label: 'Z gabinetu' },
  { href: '/lekarz', label: 'O lekarzu' },
];

export interface MenuLink {
  href: string;
  label: string;
  /** krótki opis pod nazwą w rozwijanym menu */
  hint?: string;
}

export interface MenuGroup {
  title: string;
  links: MenuLink[];
}

// Pełna mapa strony – z niej korzysta rozwijane menu (trzy paski) i stopka.
// Nową podstronę dopisz tutaj, a pojawi się w obu miejscach.
export const menuGroups: MenuGroup[] = [
  {
    title: 'Gdzie z tym iść?',
    links: [
      { href: '/do-kogo', label: 'Do kogo z tym?', hint: 'objaw → właściwy lekarz' },
      { href: '/specjalisci', label: 'Specjaliści', hint: 'kto czym się zajmuje' },
      { href: '/kompas', label: 'Kompas', hint: 'jak pilne to jest?' },
      { href: '/sciezka-pacjenta', label: 'Ścieżka pacjenta (NFZ)', hint: 'skierowania, kolejki' },
      { href: '/teczka', label: 'Teczka na wizytę', hint: 'przygotuj się do lekarza' },
    ],
  },
  {
    title: 'Nagłe sytuacje',
    links: [
      { href: '/pierwsza-pomoc', label: 'Pierwsza pomoc', hint: 'krok po kroku, także offline' },
      { href: '/pierwsza-pomoc/sciagawka', label: 'Ściągawka na lodówkę', hint: 'wszystkie hasła na kartce' },
    ],
  },
  {
    title: 'Wiedza',
    links: [
      { href: '/atlas', label: 'Atlas ciała', hint: 'interaktywny model 3D' },
      { href: '/czym-sie-rozni', label: 'Porównania', hint: 'czym się różni…?' },
      { href: '/z-gabinetu', label: 'Z gabinetu', hint: 'pacjent pyta, lekarz odpowiada' },
      { href: '/slownik', label: 'Słownik', hint: 'co znaczy w moim opisie?' },
    ],
  },
  {
    title: 'Płuca i oddech',
    links: [
      { href: '/oddech', label: 'Trener oddechu', hint: 'ćwiczenia z animacją' },
      { href: '/inhalatory', label: 'Jak używać inhalatora', hint: '6 typów, częste błędy' },
      { href: '/palenie', label: 'Palenie i płuca', hint: 'spirometria, rzucanie' },
      { href: '/powietrze', label: 'Jakość powietrza', hint: 'na żywo ze Śląska' },
    ],
  },
  {
    title: 'O stronie',
    links: [
      { href: '/lekarz', label: 'O lekarzu', hint: 'gabinety i umawianie' },
      { href: '/informacje', label: 'Informacje prawne i prywatność' },
    ],
  },
];
