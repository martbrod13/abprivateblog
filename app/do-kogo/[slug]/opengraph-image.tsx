import { renderOg, ogContentType, ogSize } from '@/lib/og';
import { getSymptom } from '@/lib/content/symptoms';
import { getSpecialist } from '@/lib/content/specialists';

type Params = { slug: string };

export const alt = 'Do jakiego lekarza iść z tym objawem?';
export const size = ogSize;
export const contentType = ogContentType;

// W Next.js 15 params to obiekt, w 16 – Promise. `await` obsługuje oba przypadki.
export default async function Image({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const s = getSymptom(slug);
  const first = s ? getSpecialist(s.firstStep.specialist) : undefined;
  return renderOg({
    eyebrow: 'Do kogo z tym?',
    title: s ? `${s.name} – do jakiego lekarza?` : 'Do kogo z tym?',
    subtitle: first ? `Pierwszy krok: ${first.name}. Sprawdź sygnały alarmowe, specjalistów i pytania, które zada lekarz.` : undefined,
  });
}
