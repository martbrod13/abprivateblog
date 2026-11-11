import { renderOg, ogContentType, ogSize } from '@/lib/og';

export const alt = 'Pierwsza pomoc – nie bój się pomóc';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Pierwsza pomoc',
    title: 'Nie bój się pomóc. Zapamiętaj hasło.',
    subtitle: 'RKO, zadławienie, UDAR, oparzenie, astma – krótkie hasła i tryb awaryjny krok po kroku.',
    accent: '#c8372d',
  });
}
