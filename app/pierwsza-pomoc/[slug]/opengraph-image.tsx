import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getAid } from '@/lib/content/firstaid';

type Params = { slug: string };

export const alt = 'Pierwsza pomoc krok po kroku';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const a = getAid(slug);
  return renderOg({
    eyebrow: a ? `Pierwsza pomoc · ${a.title}` : 'Pierwsza pomoc',
    title: a ? a.hook : 'Nie bój się pomóc',
    subtitle: a ? a.remember : undefined,
    accent: a?.color ?? '#c8372d',
  });
}
