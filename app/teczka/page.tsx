import type { Metadata } from 'next';
import Teczka from '@/components/Teczka';

export const metadata: Metadata = {
  title: 'Teczka na wizytę – przygotuj się do lekarza',
  description:
    'Zapisz objawy, leki i pytania do lekarza, policz paczkolata i wydrukuj schludną kartkę na wizytę. Nic nie jest wysyłane ani zapisywane.',
};

export default function TeczkaPage() {
  return (
    <div className="container narrow">
      <header className="page-head no-print">
        <span className="eyebrow">Teczka na wizytę</span>
        <h1>Przyjdź przygotowany</h1>
        <p className="lead">
          Wizyta trwa krótko, a stres sprawia, że łatwo o czymś zapomnieć. Wypełnij Teczkę, a dostaniesz kartkę do
          wydrukowania albo pokazania lekarzowi na telefonie.
        </p>
      </header>
      <Teczka />
    </div>
  );
}
