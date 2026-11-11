import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getComparison } from '@/lib/content/comparisons';

type Params = { slug: string };

export const alt = 'Czym to się różni? Porównanie objawów';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  return renderOg({
    eyebrow: 'Czym to się różni?',
    title: c ? c.title : 'Podobne objawy, różne sprawy',
    subtitle: c ? `${c.a} i ${c.b.toLowerCase()} – porównanie obok siebie i kiedy iść do lekarza.` : undefined,
  });
}
