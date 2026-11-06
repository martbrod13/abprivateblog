import type { Metadata } from 'next';
import { doctor, doctorFullName } from '@/lib/content/doctor';

export const metadata: Metadata = {
  title: 'Informacje prawne i prywatność',
};

// TODO: przed publikacją niech te treści przejrzy prawnik lub osoba zajmująca się RODO.

export default function InfoPage() {
  return (
    <div className="container narrow prose" style={{ paddingTop: '3rem' }}>
      <span className="eyebrow">Informacje</span>
      <h1>Informacje prawne i prywatność</h1>

      <h2>Charakter treści</h2>
      <p>
        Strona ma charakter edukacyjny i informacyjny. Treści nie stanowią porady medycznej, nie służą do stawiania
        diagnozy ani do wyboru leczenia i nie zastępują konsultacji z lekarzem. Każda sytuacja zdrowotna wymaga
        indywidualnej oceny.
      </p>
      <p>
        Kompas „Jak pilne to jest?” pomaga zdecydować, gdzie szukać pomocy. Jeśli masz wątpliwości, wybierz pilniejszą
        opcję. W stanie zagrożenia życia dzwoń na numer alarmowy <a href="tel:112">112</a>.
      </p>

      <h2>Autor treści</h2>
      <p>
        Autorem i osobą odpowiedzialną za treści medyczne jest {doctorFullName} ({doctor.specialties.join(', ').toLowerCase()}
        {doctor.pwzConfirmed ? `, nr PWZ ${doctor.pwz}` : ''}). Treści oznaczone jako „wersja robocza” czekają na jego
        weryfikację.
      </p>

      <h2>Prywatność</h2>
      <p>
        Strona nie zbiera danych o zdrowiu. „Teczka na wizytę” działa wyłącznie w Twojej przeglądarce – wpisane dane nie
        są nigdzie wysyłane ani zapisywane i znikają po zamknięciu karty.
      </p>
      <p>
        Strona nie używa ciasteczek śledzących ani narzędzi reklamowych. W pamięci przeglądarki zapisujemy jedynie
        wybrany rozmiar tekstu.
      </p>
      <p>
        Przycisk „Umów wizytę” prowadzi do serwisu ZnanyLekarz, który działa na własnych zasadach przetwarzania danych.
      </p>

      <h2>Kontakt</h2>
      <p>
        Strona nie służy do konsultacji. Pytań dotyczących własnego zdrowia nie zadawaj przez formularze ani wiadomości
        – umów się na wizytę.
      </p>
    </div>
  );
}
