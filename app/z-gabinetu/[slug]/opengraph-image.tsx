import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getPost } from '@/lib/content/posts';

type Params = { slug: string };

export const alt = 'Z gabinetu – pacjent pyta, lekarz odpowiada';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({
    eyebrow: 'Z gabinetu',
    title: post ? post.title : 'Pacjent pyta, lekarz odpowiada',
    subtitle: post ? `„${post.question}”` : undefined,
  });
}
