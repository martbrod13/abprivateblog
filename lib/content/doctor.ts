import type { Doctor } from './types';

// Dane lekarza. Pola oznaczone TODO uzupełnij razem z tatą.
// Numer PWZ pochodzi z publicznych katalogów lekarzy – POTWIERDŹ go z tatą
// i wtedy ustaw `pwzConfirmed: true`.

export const doctor: Doctor = {
  title: 'lek.',
  firstName: 'Arkadiusz',
  lastName: 'Brodowski',
  specialties: ['Pulmonolog', 'Internista'],
  pwz: '1195445',
  pwzConfirmed: false,
  bookingUrl: 'https://www.znanylekarz.pl/profil/arkadiusz-brodowski',
  // Zdjęcie z profilu ZnanyLekarz (przycięte). Najlepiej podmienić na oryginalny plik od taty w wyższej rozdzielczości.
  photo: '/lekarz/arkadiusz-brodowski.jpg',
  onlineConsultations: true,
  intro:
    'Zajmuję się chorobami płuc i chorobami wewnętrznymi. Na tej stronie tłumaczę, jak działa nasz organizm i podpowiadam, gdzie szukać pomocy, gdy coś się dzieje.',
  // TODO: tata – kilka zdań o sobie: wykształcenie, doświadczenie, podejście do pacjenta.
  about: [
    'Przyjmuję pacjentów w Będzinie, Sosnowcu, Katowicach i Piekarach Śląskich. W Piekarach Śląskich pracuję także w szpitalu i w poradni.',
  ],
  helpsWith: [
    'przewlekły kaszel',
    'duszność',
    'astma',
    'POChP',
    'infekcje dróg oddechowych i ich powikłania',
    'interpretacja spirometrii i badań obrazowych płuc',
    'zmiany w płucach wykryte w RTG lub tomografii',
    'choroby wewnętrzne',
  ],
  places: [
    {
      name: 'Specjalistyczna Praktyka Lekarska',
      street: 'ul. Małobądzka 34',
      postal: '42-500',
      city: 'Będzin',
      kind: 'Gabinet prywatny',
    },
    {
      name: 'Almiro-med',
      street: 'Aleja Zwycięstwa 6',
      postal: '41-200',
      city: 'Sosnowiec',
      kind: 'Gabinet prywatny',
    },
    {
      name: 'Bluemed Clinic Katowice Brynów',
      street: 'ul. Świętego Huberta 6',
      postal: '40-542',
      city: 'Katowice',
      kind: 'Gabinet prywatny',
    },
    {
      name: 'Szpital i poradnia',
      street: 'ul. Szpitalna 11',
      postal: '41-940',
      city: 'Piekary Śląskie',
      kind: 'Szpital i poradnia',
      // TODO: pełna nazwa szpitala i poradni oraz informacja o NFZ (pole `note`).
    },
  ],
};

export const doctorFullName = `${doctor.title} ${doctor.firstName} ${doctor.lastName}`;
