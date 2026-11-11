import type { Metadata } from 'next';
import Link from 'next/link';
import { firstAid } from '@/lib/content/firstaid';
import CprMetronome from '@/components/firstaid/CprMetronome';
import FirstAidQuiz from '@/components/firstaid/FirstAidQuiz';
import ReviewNote from '@/components/ReviewNote';

export const metadata: Metadata = {
  title: 'Pierwsza pomoc krok po kroku – hasła, które zapamiętasz',
  description:
    'Co robić, gdy ktoś nie oddycha, zadławił się, ma udar, krwawi, ma drgawki albo napad astmy. Krótkie hasła, duże kroki, metronom do RKO i quiz.',
};

export default function FirstAidPage() {
  const cpr = firstAid.find((a) => a.slug === 'nie-oddycha');
  const others = firstAid.filter((a) => a.slug !== 'nie-oddycha' && a.slug !== 'jak-dzwonic-112');
  const call = firstAid.find((a) => a.slug === 'jak-dzwonic-112');

  return (
    <div className="container">
      <header className="page-head aid-hero">
        <div>
          <span className="eyebrow" style={{ color: 'var(--red)' }}>
            Pierwsza pomoc
          </span>
          <h1>
            Nie bój się pomóc.
            <br />
            Zapamiętaj hasło.
          </h1>
          <p className="lead">
            W stresie nikt nie pamięta podręcznika. Dlatego każda sytuacja ma tu jedno krótkie hasło i kilka dużych kroków.
            Gdy coś się stanie – otwórz kartę i włącz tryb awaryjny, który poprowadzi Cię krok po kroku.
          </p>
          <div className="tag-row" style={{ gap: '0.6rem' }}>
            <a className="btn btn-primary" href="tel:112" style={{ background: 'var(--red)', fontSize: '1.1rem' }}>
              📞 Zadzwoń 112
            </a>
            <Link className="btn btn-ghost" href="/pierwsza-pomoc/sciagawka">
              🖨 Ściągawka na lodówkę
            </Link>
          </div>
        </div>
        {call && (
          <Link href={`/pierwsza-pomoc/${call.slug}`} className="call-card">
            <span className="eyebrow">Jak dzwonić na 112</span>
            <strong>{call.hook}</strong>
            <ul>
              {call.hookParts?.map((p) => (
                <li key={p.key}>
                  <b>{p.key}</b> – {p.text}
                </li>
              ))}
            </ul>
            <span className="muted">Głośnik · nie rozłączaj się pierwszy →</span>
          </Link>
        )}
      </header>

      {cpr && (
        <section className="aid-cpr">
          <div>
            <span className="eyebrow" style={{ color: '#fff' }}>
              Najważniejsze, co możesz umieć
            </span>
            <h2>{cpr.title}</h2>
            <p className="aid-cpr-hook">{cpr.hook}</p>
            <div className="hook-parts">
              {cpr.hookParts?.map((p) => (
                <div key={p.key}>
                  <strong>{p.key}</strong>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
            <Link className="btn btn-light" href={`/pierwsza-pomoc/${cpr.slug}`} style={{ marginTop: '1.2rem' }}>
              Zobacz kroki i tryb awaryjny →
            </Link>
          </div>
          <div className="aid-cpr-metro">
            <CprMetronome />
          </div>
        </section>
      )}

      <section className="section-tight">
        <h2>Co się dzieje?</h2>
        <div className="aid-grid">
          {others.map((a) => (
            <Link key={a.slug} href={`/pierwsza-pomoc/${a.slug}`} className="aid-card" style={{ borderTopColor: a.color }}>
              <span className="aid-icon" aria-hidden="true">
                {a.icon}
              </span>
              <strong>{a.title}</strong>
              <span className="aid-hook" style={{ color: a.color }}>
                {a.hook}
              </span>
              <span className="muted aid-short">{a.short}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-tight" id="quiz" style={{ scrollMarginTop: '100px' }}>
        <div className="article-grid">
          <div>
            <h2>Sprawdź się: co robisz?</h2>
            <p className="muted">
              8 krótkich scenek. Odpowiadanie na pytania utrwala wiedzę dużo lepiej niż samo czytanie – zrób quiz raz na
              jakiś czas.
            </p>
            <FirstAidQuiz />
          </div>
          <aside>
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Prawo jest po Twojej stronie</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                Osoba udzielająca pierwszej pomocy korzysta z ochrony prawnej przewidzianej dla funkcjonariuszy publicznych.
                Za nieudzielenie pomocy grozi natomiast odpowiedzialność karna.
              </p>
              <p className="muted" style={{ fontSize: '0.95rem', margin: 0 }}>
                Najgorsze, co możesz zrobić, to nic nie zrobić. Nawet sam telefon na 112 to już pomoc.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Idź na kurs</h3>
              <p className="muted" style={{ fontSize: '0.95rem', margin: 0 }}>
                Ta strona przypomina najważniejsze kroki, ale nie zastąpi ćwiczeń na fantomie. Kilka godzin kursu pierwszej
                pomocy daje pewność, której nie da żaden tekst.
              </p>
            </div>
          </aside>
        </div>
        <ReviewNote compact />
        <p className="muted" style={{ fontSize: '0.85rem' }}>
          Na podstawie wytycznych Europejskiej Rady Resuscytacji (ERC 2021). Dotyczy dorosłych – pierwsza pomoc u dzieci i
          niemowląt wygląda częściowo inaczej.
        </p>
      </section>
    </div>
  );
}
