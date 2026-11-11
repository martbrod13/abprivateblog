import { renderOg, ogContentType, ogSize } from '@/lib/og';

export const alt = 'Co Ci dolega? Powiem Ci, do kogo iść.';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Do kogo z tym?',
    title: 'Co Ci dolega? Powiem Ci, do kogo iść.',
    subtitle: 'Przewodnik po objawach i specjalistach, Atlas ciała, Kompas pilności i jakość powietrza na Śląsku.',
  });
}
