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
  { href: '/kompas', label: 'Kompas' },
  { href: '/atlas', label: 'Atlas ciała' },
  { href: '/czym-sie-rozni', label: 'Porównania' },
  { href: '/z-gabinetu', label: 'Z gabinetu' },
  { href: '/powietrze', label: 'Powietrze' },
  { href: '/oddech', label: 'Oddech' },
  { href: '/lekarz', label: 'O lekarzu' },
];
