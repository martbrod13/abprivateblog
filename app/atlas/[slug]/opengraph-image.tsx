import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getOrgan } from '@/lib/content/organs';

type Params = { slug: string };

export const alt = 'Atlas ciała – jak działa ten narząd';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const organ = getOrgan(slug);
  return renderOg({
    eyebrow: 'Atlas ciała',
    title: organ ? organ.name : 'Ciało od środka',
    subtitle: organ ? `${organ.tagline}. Co robi, z czym współpracuje i kiedy iść do lekarza.` : undefined,
  });
}
