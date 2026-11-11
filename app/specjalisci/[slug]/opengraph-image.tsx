import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getSpecialist } from '@/lib/content/specialists';

type Params = { slug: string };

export const alt = 'Kim jest ten specjalista i z czym do niego iść';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const s = getSpecialist(slug);
  return renderOg({
    eyebrow: 'Specjaliści',
    title: s ? `${s.name} – z czym iść?` : 'Kto czym się zajmuje?',
    subtitle: s ? s.short : undefined,
  });
}
