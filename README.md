# Oddech i Ciało – strona lek. Arkadiusza Brodowskiego

Private blog for my dad! I love you ❤️

Edukacyjna strona i blog pulmonologa i internisty. Next.js 15 + React 19 + three.js, bez bazy danych
i bez zewnętrznych usług – wszystkie treści są w plikach w `lib/content`.

## Uruchomienie (VS Code)

Potrzebny jest Node.js 18.18 lub nowszy (najlepiej 20 albo 22).

```bash
npm install
npm run dev
```

Strona działa pod adresem http://localhost:3000.

Wersja produkcyjna:

```bash
npm run build
npm start
```

Sprawdzenie typów: `npm run typecheck`.

## Co jest na stronie

| Adres | Co to jest |
| --- | --- |
| `/` | Hero „Co Ci dolega? Powiem Ci, do kogo iść” z wyszukiwarką, modelem 3D i siatką narządów |
| `/do-kogo` | **Główny dział:** mapa ciała + wyszukiwarka objawów → karta: sygnały alarmowe, pierwszy krok, specjaliści, skierowanie, badania, o co zapyta lekarz |
| `/do-kogo/[objaw]` | Karta objawu (27 objawów) z linkiem do Teczki, Kompasu, Atlasu i przyciskiem „Wyślij bliskiemu” |
| `/specjalisci` | Karty 22 specjalistów: z czym iść, jak wygląda wizyta, badania, skierowanie na NFZ |
| `/sciezka-pacjenta` | Jak dostać się do lekarza na NFZ: POZ, e-skierowanie, kolejki, bez skierowania, prywatnie |
| `/atlas` | Atlas ciała – model 3D z przełącznikiem układów i panelem narządu |
| `/atlas/[narząd]` | Pełny artykuł: tryby „Jak to działa?” i „Coś mi dolega” |
| `/kompas` | Kompas „Jak pilne to jest?” – pytania prowadzące do koloru pilności |
| `/czym-sie-rozni` | Porównania obok siebie (kaszel suchy czy mokry, astma czy POChP…) |
| `/z-gabinetu` | Wpisy „Pacjent pyta” z wersją w 30 sekund i miejscem na nagranie audio |
| `/teczka` | Teczka na wizytę z kalkulatorem paczkolat – do druku, nic nie jest wysyłane |
| `/powietrze` | Jakość powietrza na żywo (GIOŚ) w miastach, gdzie przyjmuje tata, z radami pulmonologa |
| `/oddech` | Trener oddechu – animowane płuca, 3 ćwiczenia, dźwięk i wibracje |
| `/inhalatory` | Instrukcja 6 typów inhalatorów: kroki, częste błędy, wzorzec wdechu, ćwiczenie tempa, test techniki |
| `/palenie` | Palenie i płuca: test „Czy zrobić spirometrię?”, licznik po rzuceniu palenia (oś czasu WHO, zaoszczędzone pieniądze), gdzie szukać pomocy |
| `/slownik` | Słownik „Co znaczy w moim opisie?”: wklej opis RTG/TK lub spirometrii → podświetlone terminy z wyjaśnieniami (34 terminy); tekst nie opuszcza przeglądarki |
| `/pierwsza-pomoc` | Pierwsza pomoc: 33 sytuacje w 5 kategoriach (w tym dzieci i niemowlęta), wyszukiwarka, z hasłami do zapamiętania (np. „5 + 5”, „UDAR”, „Woda przez 20 minut”), metronom RKO (30:2 i 15:2 dla dzieci), quiz z losowanymi scenkami |
| `/pierwsza-pomoc/[sytuacja]` | Karta z krokami, „czego nie robić” i **trybem awaryjnym** (duże kroki, czytanie na głos, ekran nie gaśnie, stały przycisk 112) |
| `/pierwsza-pomoc/sciagawka` | Wszystkie hasła na jednej kartce do druku |
| `/lekarz` | Profil taty, adresy gabinetów, przycisk ZnanyLekarz |
| `/informacje` | Zastrzeżenia medyczne i prywatność |
| `/offline` | Strona „Brak internetu” z listą kart pierwszej pomocy (pokazuje ją service worker) |
| `/recenzja` | **Ukryta, na hasło** strona recenzji dla taty (noindex, poza menu i sitemap): cała treść medyczna w jednym miejscu, przyciski „Zatwierdzam / Do poprawy”, notatki, eksport uwag, wersja do druku |

## Czytanie na głos i podglądy linków

- Przycisk **„Przeczytaj mi”** (`components/ReadAloud.tsx`) jest na stronach narządów, objawów, specjalistów, porównań, wpisów i ścieżki pacjenta. Używa głosu wbudowanego w telefon lub komputer – nic nie kosztuje i nie wysyła tekstu. Elementy z `data-noread` są pomijane.
- **Podglądy linków** (`lib/og.tsx` + pliki `opengraph-image.tsx`) – przy wysyłaniu linku na Messengerze, Facebooku czy WhatsAppie pojawia się grafika z tytułem strony. Kroje (Fraunces, Inter) są pobierane z Google Fonts podczas generowania obrazka.

## Model 3D

Model jest zbudowany w kodzie z prostych brył three.js (`components/atlas/bodyModel.ts`) – nie używa żadnych
plików 3D z internetu, więc nie ma problemu z licencjami. Każdy narząd ma nazwę (slug) taką samą jak w
`lib/content/organs.ts`. Gdy przeglądarka nie obsługuje WebGL, pokazuje się wersja zastępcza, a siatka narządów
działa zawsze.

## Jak edytować treści

Wszystko jest w `lib/content`:

- `organs.ts` – narządy (co robi, dla dociekliwych, powiązania, ciekawostka, jak dbać, objawy, sygnały alarmowe)
- `kompas.ts` – sytuacje w Kompasie (pytania → wyniki z kolorem pilności)
- `comparisons.ts` – porównania
- `posts.ts` – wpisy „Z gabinetu”
- `doctor.ts` – dane taty i adresy
- `breathing.ts` – ćwiczenia w Trenerze oddechu
- `inhalers.ts` – instrukcje inhalatorów
- `firstaid.ts` – sytuacje pierwszej pomocy (wg ERC 2021) i pytania quizu
- `glossary.ts` – terminy słownika (wzorce `match` służą do wyszukiwania słów we wklejonym opisie)
- `smoking.ts` – oś czasu po rzuceniu palenia, pytania testu spirometrii, pomoc dla palących
- `symptoms.ts` – objawy w dziale „Do kogo z tym?” (regiony ciała, specjaliści, pytania lekarza)
- `specialists.ts` – karty specjalistów i informacja o skierowaniu na NFZ
- `../air.ts` – miasta i rady do jakości powietrza (dane pobierane z API GIOŚ, cache 30 min)

Każda treść medyczna ma pole `reviewed: false`. Dopóki tata jej nie sprawdzi, strona pokazuje czytelnikowi
informację „wersja robocza – czeka na weryfikację”. Po sprawdzeniu zmień na `reviewed: true` – pojawi się
„Sprawdzone przez lek. Arkadiusza Brodowskiego”.

## Do zrobienia przed publikacją

- [ ] Tata czyta i poprawia **wszystkie** treści medyczne na `/recenzja`, potem `reviewed: true` (lista z eksportu podaje plik i slug)
- [ ] Potwierdzić numer PWZ (w `doctor.ts` jest numer z publicznych katalogów) → `pwzConfirmed: true`
- [x] Zdjęcie taty (z ZnanyLekarz, przycięte) – najlepiej podmienić na oryginał w wyższej rozdzielczości: `public/lekarz/arkadiusz-brodowski.jpg`
- [ ] Kilka zdań o tacie w `doctor.ts` (`about`) i pełna nazwa szpitala w Piekarach Śląskich
- [ ] Tata sprawdza **pierwszą pomoc** (`firstaid.ts`) – tu każdy szczegół musi być zgodny z aktualnymi wytycznymi
- [ ] Tata sprawdza **dział „Do kogo z tym?”** (`symptoms.ts`, `specialists.ts`) – to serce strony, warto go przejrzeć jako pierwszy
- [ ] Sprawdzić aktualność zasad NFZ na stronie Ścieżka pacjenta
- [ ] Tata sprawdza rady przy jakości powietrza (`lib/air.ts`) ćwiczenia oddechowe (`lib/content/breathing.ts`) i instrukcje inhalatorów (`lib/content/inhalers.ts`)
- [ ] Po publikacji sprawdzić, czy API GIOŚ odpowiada z serwera (np. Vercel) – jeśli nie, strona pokaże link do powietrze.gios.gov.pl
- [ ] Sprawdzić numery telefonów NFZ i godziny nocnej i świątecznej opieki
- [ ] Nazwa strony (`lib/site.ts`, teraz „Oddech i Ciało”) i domena
- [ ] Ustawić `NEXT_PUBLIC_SITE_URL` (np. w Vercel) na docelowy adres
- [ ] Przegląd stron „Informacje prawne” przez osobę znającą RODO
- [ ] Ustawić w Vercelu hasło `REVIEW_PASSWORD` (bez niego `/recenzja` na produkcji jest wyłączona)
- [ ] Tata przegląda stronę pod kątem zasad Kodeksu Etyki Lekarskiej (informacja tak, reklama nie)
- [ ] Na telefonie: wejść w Pierwszą pomoc, włączyć tryb samolotowy i sprawdzić, czy karty się otwierają

## Publikacja

Najprościej przez [Vercel](https://vercel.com): import repozytorium z GitHuba, bez dodatkowej konfiguracji.

### Hasło do strony recenzji

W Vercelu: **Project → Settings → Environment Variables** → dodaj `REVIEW_PASSWORD` z wybranym hasłem
(najlepiej bez polskich znaków – Safari bywa z nimi kapryśne) → **Redeploy**.
Tata wchodzi na `/recenzja`, przeglądarka pyta o login i hasło: login może być dowolny, liczy się hasło.
Lokalnie (`npm run dev`) bez ustawionego hasła strona jest otwarta.

### Aplikacja i tryb offline

- `app/manifest.ts` + ikony w `public/icons` – stronę można zainstalować na telefonie.
- `public/sw.js` – service worker. Po wejściu do działu Pierwsza pomoc zapisuje na urządzeniu wszystkie karty
  (lista: `/offline-pages.json`), więc działają bez internetu. Przy słabym zasięgu karta pokazuje się po 3 s z pamięci.
- Service worker działa tylko w wersji produkcyjnej (`npm run build && npm start` albo Vercel), w `npm run dev` jest wyłączony.
- Po każdym wdrożeniu zapisane pliki odświeżają się same (wersja z `VERCEL_GIT_COMMIT_SHA`).
