import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { organs } from '@/lib/content/organs';
import { kompas, NISOL_INFO } from '@/lib/content/kompas';
import { comparisons } from '@/lib/content/comparisons';
import { posts } from '@/lib/content/posts';
import { symptoms } from '@/lib/content/symptoms';
import { specialists, noReferralExtra } from '@/lib/content/specialists';
import { firstAid, quiz, aidCategories } from '@/lib/content/firstaid';
import { glossary } from '@/lib/content/glossary';
import { inhalers, generalTips } from '@/lib/content/inhalers';
import { exercises } from '@/lib/content/breathing';
import { milestones, spiroSymptoms, spiroExposures, quitHelp } from '@/lib/content/smoking';
import { urgencyMeta } from '@/lib/content/systems';
import { doctor, doctorFullName } from '@/lib/content/doctor';
import { AIR_ADVICE, AIR_LEVELS } from '@/lib/air';
import PrintButton from '@/components/PrintButton';
import { ItemReview, ReviewSummary } from '@/components/review/ReviewControls';

// Ukryta strona recenzji treści medycznych dla lekarza.
// - nie ma jej w menu ani w sitemap,
// - ma noindex/nofollow (celowo NIE blokujemy jej w robots.txt – wtedy Google
//   nie zobaczyłby noindex i mógłby zaindeksować sam adres, gdyby ktoś go podlinkował),
// - nie zawiera niczego, czego nie ma na publicznych stronach.

export const metadata: Metadata = {
  title: 'Recenzja treści',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/* ---------- małe klocki do wyświetlania treści ---------- */

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rv-field">
      <div className="rv-label">{label}</div>
      <div className="rv-value">{children}</div>
    </div>
  );
}

function List({ label, items }: { label: string; items?: readonly string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <Field label={label}>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </Field>
  );
}

function Text({ label, text }: { label: string; text?: string }) {
  if (!text) return null;
  return (
    <Field label={label}>
      <p>{text}</p>
    </Field>
  );
}

/* ---------- model sekcji ---------- */

interface Item {
  slug: string;
  title: string;
  /** adres żywej strony, na której ta treść się pojawia */
  href?: string;
  /** undefined = treść nie ma pola `reviewed` (tylko do przeczytania) */
  reviewed?: boolean;
  body: ReactNode;
}

interface Section {
  id: string;
  name: string;
  file: string;
  note?: string;
  items: Item[];
}

const catName = (id: string) => aidCategories.find((c) => c.id === id)?.name ?? id;

const sections: Section[] = [
  {
    id: 'pierwsza-pomoc',
    name: 'Pierwsza pomoc',
    file: 'lib/content/firstaid.ts',
    note: 'Najważniejsza sekcja – tu błąd może kosztować najwięcej. Kroki oparte na wytycznych ERC 2021; warto porównać z polskim tłumaczeniem wytycznych ERC 2025.',
    items: firstAid.map((a) => ({
      slug: a.slug,
      title: `${a.icon} ${a.title}`,
      href: `/pierwsza-pomoc/${a.slug}`,
      reviewed: a.reviewed,
      body: (
        <>
          <Text label="Kategoria" text={`${catName(a.category)}${a.call112 ? ' · od razu 112' : ''}`} />
          <Text label="Krótko" text={a.short} />
          <Text label="Hasło do zapamiętania" text={a.hook} />
          <List label="Rozwinięcie hasła" items={a.hookParts?.map((p) => `${p.key} – ${p.text}`)} />
          <List label="Jak rozpoznać" items={a.recognize} />
          <Field label="Kroki">
            <ol>
              {a.steps.map((s, i) => (
                <li key={i}>
                  <strong>{s.title}</strong> – {s.detail}
                </li>
              ))}
            </ol>
          </Field>
          <List label="Czego nie robić" items={a.dont} />
          <Text label="Zapamiętaj" text={a.remember} />
        </>
      ),
    })),
  },
  {
    id: 'quiz',
    name: 'Quiz pierwszej pomocy',
    file: 'lib/content/firstaid.ts (quiz)',
    note: 'Pytania nie mają pola reviewed – poprawne odpowiedzi są oznaczone ✓.',
    items: quiz.map((q, i) => ({
      slug: `pytanie-${i + 1}`,
      title: `${i + 1}. ${q.q}`,
      href: '/pierwsza-pomoc#quiz',
      body: (
        <>
          <Field label="Odpowiedzi">
            <ul>
              {q.options.map((o, j) => (
                <li key={j} className={j === q.correct ? 'rv-correct' : undefined}>
                  {j === q.correct ? '✓ ' : ''}
                  {o}
                </li>
              ))}
            </ul>
          </Field>
          <Text label="Wyjaśnienie" text={q.explain} />
        </>
      ),
    })),
  },
  {
    id: 'objawy',
    name: 'Do kogo z tym? – objawy',
    file: 'lib/content/symptoms.ts',
    note: 'Główna funkcja strony: z jakim objawem do jakiego lekarza.',
    items: symptoms.map((s) => ({
      slug: s.slug,
      title: s.name,
      href: `/do-kogo/${s.slug}`,
      reviewed: s.reviewed,
      body: (
        <>
          <Text label="Wstęp" text={s.intro} />
          <List label="Pilnie – 112 / SOR" items={s.urgent} />
          <Text label={`Pierwszy krok (${s.firstStep.specialist})`} text={s.firstStep.text} />
          <List label="Specjaliści" items={s.specialists.map((x) => `${x.slug}: ${x.when}`)} />
          <List label="Możliwe badania" items={s.tests} />
          <List label="O co zapyta lekarz" items={s.doctorAsks} />
        </>
      ),
    })),
  },
  {
    id: 'specjalisci',
    name: 'Specjaliści',
    file: 'lib/content/specialists.ts',
    items: specialists.map((s) => ({
      slug: s.slug,
      title: s.name,
      href: `/specjalisci/${s.slug}`,
      reviewed: s.reviewed,
      body: (
        <>
          <Text label="Dziedzina" text={s.field} />
          <Text label="Krótko" text={s.short} />
          <List label="Z czym przyjść" items={s.goWith} />
          <Text label="Jak wygląda wizyta" text={s.visit} />
          <List label="Badania" items={s.tests} />
          <Text
            label="Skierowanie (NFZ)"
            text={`${s.referral ? 'potrzebne' : 'niepotrzebne'}${s.referralNote ? ` – ${s.referralNote}` : ''}`}
          />
        </>
      ),
    })),
  },
  {
    id: 'kompas',
    name: 'Kompas „Jak pilne to jest?”',
    file: 'lib/content/kompas.ts',
    note: 'Każda sytuacja to drzewko pytań. Najważniejsze: czy progi pilności (112 / dziś / kilka dni / dom) są dobrze ustawione.',
    items: kompas.map((k) => ({
      slug: k.slug,
      title: `${k.icon} ${k.title}`,
      href: `/kompas?sytuacja=${k.slug}`,
      reviewed: k.reviewed,
      body: (
        <>
          <Field label="Pytania">
            <ol>
              {k.questions.map((q) => (
                <li key={q.id}>
                  <strong>{q.question}</strong>
                  {q.hint ? <em> ({q.hint})</em> : null}
                  <ul>
                    {q.options.map((o, i) => (
                      <li key={i}>
                        {o.label} → <code>{o.next}</code>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Field>
          <Field label="Wyniki">
            <ul>
              {k.results.map((r) => (
                <li key={r.id}>
                  <code>{r.id}</code>{' '}
                  <span className={`rv-urg rv-urg-${r.urgency}`}>{urgencyMeta[r.urgency].short}</span>{' '}
                  <strong>{r.title}</strong> – {r.where}. {r.why}
                  {r.bring?.length ? <div className="rv-sub">Zabierz: {r.bring.join('; ')}</div> : null}
                  {r.returnIf?.length ? <div className="rv-sub">Wróć, jeśli: {r.returnIf.join('; ')}</div> : null}
                </li>
              ))}
            </ul>
          </Field>
        </>
      ),
    })),
  },
  {
    id: 'narzady',
    name: 'Atlas ciała – narządy',
    file: 'lib/content/organs.ts',
    items: organs.map((o) => ({
      slug: o.slug,
      title: `${o.name} (${o.latin})`,
      href: `/atlas/${o.slug}`,
      reviewed: o.reviewed,
      body: (
        <>
          <Text label="Podpis" text={o.tagline} />
          <Text label="Co to jest" text={o.what} />
          <List label="Co robi" items={o.does} />
          <List label="Dla dociekliwych" items={o.deep} />
          <List label="Powiązania" items={o.connections.map((c) => `${c.slug}: ${c.why}`)} />
          <Text label="Ciekawostka" text={o.fact} />
          <List label="Jak dbać" items={o.care} />
          <List label="Możliwe objawy" items={o.trouble.signs} />
          <List label="Sygnały alarmowe" items={o.trouble.redFlags} />
          <Text label="Pierwszy krok" text={o.trouble.firstStep} />
          <List label="Specjaliści" items={o.trouble.specialists} />
        </>
      ),
    })),
  },
  {
    id: 'porownania',
    name: 'Porównania „Czym się różni?”',
    file: 'lib/content/comparisons.ts',
    items: comparisons.map((c) => ({
      slug: c.slug,
      title: c.title,
      href: `/czym-sie-rozni/${c.slug}`,
      reviewed: c.reviewed,
      body: (
        <>
          <Text label="Wstęp" text={c.intro} />
          <Field label="Tabela">
            <table className="rv-table">
              <thead>
                <tr>
                  <th />
                  <th>{c.a}</th>
                  <th>{c.b}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r, i) => (
                  <tr key={i}>
                    <th scope="row">{r.label}</th>
                    <td>{r.a}</td>
                    <td>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Field>
          <Text label="Wniosek" text={c.takeaway} />
          <List label="Kiedy do lekarza" items={c.whenDoctor} />
          <Text label="Sygnał alarmowy" text={c.redFlag} />
        </>
      ),
    })),
  },
  {
    id: 'wpisy',
    name: 'Wpisy „Z gabinetu”',
    file: 'lib/content/posts.ts',
    note: 'Wpisy są pisane w imieniu lekarza – warto sprawdzić też, czy brzmią jak on.',
    items: posts.map((p) => ({
      slug: p.slug,
      title: p.title,
      href: `/z-gabinetu/${p.slug}`,
      reviewed: p.reviewed,
      body: (
        <>
          <Text label="Pytanie pacjenta" text={p.question} />
          <List label="W 30 sekund" items={p.short} />
          {p.sections.map((s, i) => (
            <Field key={i} label={s.heading}>
              {s.paragraphs.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
              {s.list?.length ? (
                <ul>
                  {s.list.map((t, j) => (
                    <li key={j}>{t}</li>
                  ))}
                </ul>
              ) : null}
            </Field>
          ))}
          <List label="Sygnały alarmowe" items={p.redFlags} />
        </>
      ),
    })),
  },
  {
    id: 'inhalatory',
    name: 'Instrukcje inhalatorów',
    file: 'lib/content/inhalers.ts',
    items: inhalers.map((h) => ({
      slug: h.id,
      title: h.name,
      href: `/inhalatory?typ=${h.id}`,
      reviewed: h.reviewed,
      body: (
        <>
          <Text label="Krótko" text={h.short} />
          <Text label="Jak rozpoznać" text={h.recognize} />
          <Text label="Przykłady" text={h.examples} />
          <Text label={`Wdech (${h.breath === 'slow' ? 'wolny' : 'szybki i mocny'})`} text={h.breathNote} />
          <Field label="Kroki">
            <ol>
              {h.steps.map((s, i) => (
                <li key={i}>
                  <strong>{s.title}</strong> – {s.detail}
                  {s.mistake ? <div className="rv-sub">Częsty błąd: {s.mistake}</div> : null}
                </li>
              ))}
            </ol>
          </Field>
        </>
      ),
    })),
  },
  {
    id: 'oddech',
    name: 'Trener oddechu – ćwiczenia',
    file: 'lib/content/breathing.ts',
    items: exercises.map((e) => ({
      slug: e.id,
      title: e.name,
      href: `/oddech`,
      reviewed: e.reviewed,
      body: (
        <>
          <Text label="Krótko" text={e.short} />
          <Text label="Dla kogo" text={e.forWhom} />
          <List label="Rytm" items={e.phases.map((p) => `${p.label} – ${p.seconds} s (${p.sub})`)} />
          <List label="Instrukcja" items={e.steps} />
        </>
      ),
    })),
  },
  {
    id: 'slownik',
    name: 'Słownik „Co znaczy w moim opisie?”',
    file: 'lib/content/glossary.ts',
    note: 'Hasła nie mają pola reviewed – jeśli tata zatwierdzi całość, usuniemy dopisek „wersja robocza” z samej strony słownika.',
    items: glossary.map((g) => ({
      slug: g.slug,
      title: g.term,
      href: `/slownik#${g.slug}`,
      body: (
        <>
          <Text label="Po ludzku" text={g.plain} />
          <Text label="Więcej" text={g.more} />
          <Text label="Zapytaj lekarza" text={g.ask} />
        </>
      ),
    })),
  },
  {
    id: 'pozostale',
    name: 'Pozostałe treści (bez pola reviewed)',
    file: 'różne pliki',
    note: 'Krótkie teksty rozsiane po stronie. Tu wystarczy przeczytać i ewentualnie dopisać notatkę.',
    items: [
      {
        slug: 'palenie-os-czasu',
        title: 'Co się dzieje po rzuceniu palenia (oś czasu WHO)',
        href: '/palenie',
        body: <List label="lib/content/smoking.ts → milestones" items={milestones.map((m) => `${m.label}: ${m.text}`)} />,
      },
      {
        slug: 'spirometria-test',
        title: 'Test „Czy zrobić spirometrię?”',
        href: '/palenie#spirometria',
        body: (
          <>
            <List label="Objawy (spiroSymptoms)" items={spiroSymptoms} />
            <List label="Narażenia (spiroExposures)" items={spiroExposures} />
          </>
        ),
      },
      {
        slug: 'pomoc-w-rzucaniu',
        title: 'Gdzie szukać pomocy w rzucaniu palenia',
        href: '/palenie',
        body: (
          <List
            label="lib/content/smoking.ts → quitHelp"
            items={quitHelp.map((q) => `${q.title}: ${q.text}${'phone' in q && q.phone ? ` (tel. ${q.phone})` : ''}`)}
          />
        ),
      },
      {
        slug: 'powietrze-porady',
        title: 'Porady przy różnej jakości powietrza',
        href: '/powietrze',
        body: (
          <List
            label="lib/air.ts → AIR_ADVICE"
            items={AIR_LEVELS.map(
              (l) =>
                `${l.name}: wszyscy – ${AIR_ADVICE[l.value]?.everyone ?? '—'} | wrażliwi – ${AIR_ADVICE[l.value]?.sensitive ?? '—'}`,
            )}
          />
        ),
      },
      {
        slug: 'inhalatory-ogolne',
        title: 'Ogólne wskazówki do inhalatorów',
        href: '/inhalatory',
        body: <List label="lib/content/inhalers.ts → generalTips" items={generalTips} />,
      },
      {
        slug: 'nisol-i-skierowania',
        title: 'Nocna pomoc i wizyty bez skierowania',
        href: '/specjalisci',
        body: (
          <>
            <Text label="lib/content/kompas.ts → NISOL_INFO" text={NISOL_INFO} />
            <List label="lib/content/specialists.ts → noReferralExtra" items={noReferralExtra} />
          </>
        ),
      },
    ],
  },
  {
    id: 'profil',
    name: 'Profil lekarza',
    file: 'lib/content/doctor.ts',
    note: 'Dane osobowe – tu tata sprawdza fakty, a nie treść medyczną.',
    items: [
      {
        slug: 'profil',
        title: doctorFullName,
        href: '/lekarz',
        body: (
          <>
            <Text label="Specjalizacje" text={doctor.specialties.join(', ')} />
            <Text
              label="Numer PWZ"
              text={`${doctor.pwz} ${doctor.pwzConfirmed ? '(potwierdzony)' : '– NIEPOTWIERDZONY, nie wyświetla się na stronie. Po potwierdzeniu ustaw pwzConfirmed: true.'}`}
            />
            <Text label="Konsultacje online" text={doctor.onlineConsultations ? 'tak' : 'nie'} />
            <Text label="Wstęp" text={doctor.intro} />
            <List label="O mnie" items={doctor.about} />
            <List label="W czym pomagam" items={doctor.helpsWith} />
            <List
              label="Miejsca przyjęć"
              items={doctor.places.map(
                (p) => `${p.name} – ${p.street}, ${p.postal} ${p.city} (${p.kind})${p.note ? ` · ${p.note}` : ''}`,
              )}
            />
          </>
        ),
      },
    ],
  },
];

/* ---------- strona ---------- */

export default function ReviewPage() {
  const withField = sections.flatMap((s) => s.items).filter((i) => i.reviewed !== undefined);
  const reviewedCount = withField.filter((i) => i.reviewed).length;
  const allItems = sections.reduce((n, s) => n + s.items.length, 0);

  return (
    <div className="container rv-page">
      <header className="page-head">
        <span className="eyebrow">Ukryta strona · tylko dla autora</span>
        <h1>Recenzja treści</h1>
        <p className="lead">
          Cała treść medyczna strony w jednym miejscu. Tej strony nie ma w menu, a wyszukiwarki jej nie pokazują.
        </p>
        <div className="no-print rv-head-actions">
          <PrintButton label="🖨 Wersja do druku" />
        </div>
      </header>

      <div className="rv-intro">
        <div className="card">
          <h2>Dla Taty</h2>
          <ol>
            <li>Czytaj po kolei – zacznij od pierwszej pomocy i „Do kogo z tym?”.</li>
            <li>
              Przy każdej pozycji kliknij <strong>✓ Zatwierdzam</strong> albo <strong>✎ Do poprawy</strong> i dopisz, co
              zmienić. Uwagi zapisują się same, w tej przeglądarce.
            </li>
            <li>
              Na koniec kliknij <strong>Kopiuj uwagi</strong> albo <strong>Pobierz plik</strong> i wyślij Martynie.
            </li>
            <li>Wolisz papier? „Wersja do druku” i długopis też zadziałają.</li>
          </ol>
        </div>
        <div className="card">
          <h2>Dla Martyny</h2>
          <ol>
            <li>Dostajesz listę: plik + identyfikator (slug) + uwagi.</li>
            <li>
              Zatwierdzone: w podanym pliku znajdź <code>slug: &apos;…&apos;</code> i zmień <code>reviewed: false</code>{' '}
              na <code>reviewed: true</code>. Dopisek „wersja robocza” zniknie sam.
            </li>
            <li>Do poprawy: popraw tekst w tym samym miejscu, a potem poproś tatę o ponowne zerknięcie.</li>
            <li>
              Licznik niżej pokazuje stan w kodzie: <strong>{reviewedCount}</strong> z <strong>{withField.length}</strong>{' '}
              pozycji ma już <code>reviewed: true</code>.
            </li>
          </ol>
        </div>
      </div>

      <ReviewSummary total={allItems} />

      <nav className="rv-toc no-print" aria-label="Sekcje recenzji">
        {sections.map((s) => {
          const tracked = s.items.filter((i) => i.reviewed !== undefined);
          const done = tracked.filter((i) => i.reviewed).length;
          return (
            <a key={s.id} href={`#${s.id}`} className="rv-toc-item">
              <span>{s.name}</span>
              <span className="rv-toc-count">
                {tracked.length ? `${done}/${tracked.length}` : `${s.items.length} poz.`}
              </span>
            </a>
          );
        })}
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="rv-section">
          <div className="rv-section-head">
            <h2>{s.name}</h2>
            <code className="rv-file">{s.file}</code>
          </div>
          {s.note ? <p className="rv-note-text">{s.note}</p> : null}

          {s.items.map((item) => (
            <article key={item.slug} id={`${s.id}-${item.slug}`} className="rv-item">
              <header className="rv-item-head">
                <h3>{item.title}</h3>
                <div className="rv-meta">
                  {item.reviewed === undefined ? (
                    <span className="rv-status rv-status-none">bez znacznika</span>
                  ) : item.reviewed ? (
                    <span className="rv-status rv-status-ok">✓ reviewed: true</span>
                  ) : (
                    <span className="rv-status rv-status-draft">wersja robocza</span>
                  )}
                  <code>{item.slug}</code>
                  {item.href ? (
                    <Link href={item.href} className="no-print" target="_blank">
                      zobacz na stronie ↗
                    </Link>
                  ) : null}
                </div>
              </header>
              <div className="rv-body">{item.body}</div>
              <ItemReview id={`${s.id}:${item.slug}`} title={item.title} file={s.file} slug={item.slug} section={s.name} />
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
