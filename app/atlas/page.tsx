import type { Metadata } from 'next';
import AtlasExplorer from '@/components/atlas/AtlasExplorer';

export const metadata: Metadata = {
  title: 'Atlas ciała – interaktywny model człowieka',
  description:
    'Obróć model człowieka, kliknij narząd i dowiedz się, jak działa, z czym współpracuje i kiedy iść z nim do lekarza.',
};

export default function AtlasPage() {
  return (
    <div className="container" style={{ paddingTop: '3rem' }}>
      <AtlasExplorer
        layout="full"
        intro={
          <div>
            <span className="eyebrow">Atlas ciała</span>
            <h1>Ciało od środka</h1>
            <p className="lead">
              Obróć model, wybierz układ i kliknij narząd. Zobaczysz, co robi, z czym współpracuje, jak o niego dbać
              i kiedy nie warto czekać z wizytą u lekarza.
            </p>
          </div>
        }
        gridTitle="Wszystkie narządy"
        gridLead="Kliknij kafelek, aby rozwinąć najważniejsze informacje. Pełny artykuł znajdziesz w panelu."
      />
    </div>
  );
}
