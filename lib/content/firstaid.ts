// Pierwsza pomoc – „hasła do zapamiętania” i kroki na podstawie wytycznych
// Europejskiej Rady Resuscytacji (ERC 2021) i kampanii „Stop Udarom” (UDAR).
// Dotyczy dorosłych. Wersja robocza – do weryfikacji przez lekarza.

export interface AidStep {
  icon: string;
  title: string;
  detail: string;
}

export interface AidScenario {
  slug: string;
  title: string;
  short: string;
  icon: string;
  color: string;
  /** krótkie hasło, które ma zostać w głowie */
  hook: string;
  /** rozpisane hasło: litery/słowa z objaśnieniem */
  hookParts?: { key: string; text: string }[];
  recognize: string[];
  steps: AidStep[];
  dont: string[];
  remember: string;
  /** czy dzwonić na 112 od razu */
  call112: boolean;
  metronome?: boolean;
  related?: string[];
  reviewed: boolean;
}

export const firstAid: AidScenario[] = [
  {
    slug: 'nie-oddycha',
    title: 'Ktoś nie oddycha – RKO',
    short: 'Osoba leży, nie reaguje i nie oddycha normalnie.',
    icon: '❤️',
    color: '#c8372d',
    hook: 'Sprawdź · Zawołaj · Zadzwoń · Uciskaj',
    hookParts: [
      { key: '30 : 2', text: '30 uciśnięć, 2 oddechy – albo same uciśnięcia, jeśli nie chcesz robić oddechów' },
      { key: '5–6 cm', text: 'tak głęboko uciskasz – mocno, środek klatki piersiowej' },
      { key: '100–120', text: 'tyle uciśnięć na minutę – szybko, w rytm metronomu poniżej' },
    ],
    recognize: ['nie reaguje na głos i potrząsanie', 'nie oddycha albo oddycha nieprawidłowo – rzadkie, chrapliwe westchnięcia to NIE jest normalny oddech'],
    steps: [
      { icon: '⚠️', title: 'Sprawdź, czy jest bezpiecznie', detail: 'Tobie nic nie może grozić – ruch uliczny, prąd, ogień. Martwy ratownik nikomu nie pomoże.' },
      { icon: '🗣️', title: 'Zawołaj i potrząśnij za ramiona', detail: 'Głośno: „Proszę pana! Proszę pani! Czy wszystko w porządku?”. Brak reakcji = działasz dalej.' },
      { icon: '👂', title: 'Udrożnij drogi oddechowe i sprawdź oddech', detail: 'Odchyl głowę, unieś brodę. Patrz, słuchaj i czuj oddech – do 10 sekund.' },
      { icon: '📞', title: 'Dzwoń 112 na głośniku', detail: 'Powiedz, że osoba nie oddycha. Poproś kogoś, żeby przyniósł defibrylator (AED). Dyspozytor poprowadzi Cię krok po kroku.' },
      { icon: '🙌', title: '30 uciśnięć', detail: 'Dłonie splecione na środku klatki piersiowej, ręce proste. Uciskaj na 5–6 cm, 100–120 razy na minutę. Pozwól klatce się unieść.' },
      { icon: '😮‍💨', title: '2 oddechy – jeśli umiesz i chcesz', detail: 'Jeśli nie – rób same uciśnięcia, bez przerwy. To też ratuje życie.' },
      { icon: '⚡', title: 'Gdy przyniosą AED – włącz go i słuchaj', detail: 'Defibrylator sam mówi, co robić. Naklej elektrody jak na rysunku i wykonuj polecenia.' },
      { icon: '🔁', title: 'Nie przerywaj', detail: 'Uciskaj do przyjazdu karetki albo aż osoba zacznie normalnie oddychać. Jeśli ktoś może Cię zmienić – zmieniajcie się co ok. 2 minuty.' },
    ],
    dont: ['Nie szukaj tętna – liczy się oddech', 'Nie czekaj, aż „może sam się obudzi”', 'Nie bój się, że coś złamiesz – uszkodzone żebro jest niczym w porównaniu z utratą życia'],
    remember: 'Nie oddycha normalnie? Dzwoń 112 i uciskaj mocno i szybko na środku klatki.',
    call112: true,
    metronome: true,
    related: ['oddycha-nieprzytomny', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'oddycha-nieprzytomny',
    title: 'Nieprzytomny, ale oddycha',
    short: 'Osoba nie reaguje, ale oddycha normalnie.',
    icon: '🛌',
    color: '#d9731f',
    hook: 'Oddycha? Na bok i patrz',
    recognize: ['nie reaguje na głos i dotyk', 'oddycha normalnie i regularnie'],
    steps: [
      { icon: '📞', title: 'Dzwoń 112', detail: 'Powiedz, że osoba jest nieprzytomna, ale oddycha.' },
      { icon: '↪️', title: 'Ułóż w pozycji bocznej', detail: 'Bliższą rękę ułóż pod kątem prostym, dalszą dłoń przyłóż do policzka, zegnij dalszą nogę w kolanie i przeturlaj osobę do siebie na bok. Głowę lekko odchyl – tak, by mogła swobodnie oddychać.' },
      { icon: '👀', title: 'Obserwuj oddech', detail: 'Sprawdzaj go co chwilę aż do przyjazdu karetki. Okryj osobę, żeby nie wychłodziła się.' },
      { icon: '❤️', title: 'Przestaje oddychać? Zaczynasz RKO', detail: 'Przewróć na plecy, dzwoń ponownie do dyspozytora i zacznij uciskać klatkę piersiową.' },
    ],
    dont: ['Nie zostawiaj osoby samej', 'Nie podawaj nic do picia ani do ust', 'Nie kładź na boku kogoś, kto nie oddycha – wtedy RKO'],
    remember: 'Oddycha – na bok i obserwuj. Nie oddycha – uciskaj.',
    call112: true,
    related: ['nie-oddycha', 'drgawki'],
    reviewed: false,
  },
  {
    slug: 'zadlawienie',
    title: 'Zadławienie u dorosłego',
    short: 'Ktoś się krztusi i nie może złapać powietrza.',
    icon: '🫢',
    color: '#c8372d',
    hook: '5 + 5',
    hookParts: [
      { key: '5', text: 'mocnych uderzeń w plecy – między łopatki' },
      { key: '+ 5', text: 'uciśnięć nadbrzusza – rękoczyn Heimlicha' },
    ],
    recognize: ['nagle łapie się za szyję', 'nie może mówić, kaszleć ani oddychać albo kaszel jest bardzo słaby', 'sinieje'],
    steps: [
      { icon: '💬', title: 'Kaszle? Zachęcaj do kaszlu', detail: 'Jeśli może kaszleć i mówić – niech kaszle mocno. Nie uderzaj wtedy w plecy.' },
      { icon: '✋', title: '5 uderzeń w plecy', detail: 'Pochyl osobę do przodu. Nasadą dłoni uderz mocno 5 razy między łopatki.' },
      { icon: '👊', title: '5 uciśnięć nadbrzusza', detail: 'Stań za osobą, obejmij ją. Pięść połóż między pępkiem a mostkiem, przykryj drugą dłonią i szarpnij mocno do siebie i w górę – do 5 razy.' },
      { icon: '🔁', title: 'Na zmianę 5 + 5', detail: 'Powtarzaj, aż ciało obce wyleci. Niech ktoś w tym czasie dzwoni na 112.' },
      { icon: '❤️', title: 'Straciła przytomność? RKO', detail: 'Połóż ostrożnie na ziemi, dzwoń 112 i zacznij uciskać klatkę piersiową.' },
      { icon: '🩺', title: 'Po uciśnięciach brzucha – do lekarza', detail: 'Nawet jeśli wszystko wróciło do normy. Uciśnięcia mogą spowodować obrażenia wewnętrzne.' },
    ],
    dont: ['Nie wkładaj palców na ślepo do gardła', 'Nie podawaj wody – może pogorszyć sytuację', 'Zasady u niemowląt i małych dzieci są inne – warto przejść kurs'],
    remember: '5 w plecy, 5 w brzuch – na zmianę, aż wyleci.',
    call112: false,
    related: ['nie-oddycha', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'udar',
    title: 'Udar mózgu',
    short: 'Nagle opada kącik ust, słabnie ręka, mowa jest niewyraźna.',
    icon: '🧠',
    color: '#7b1f4a',
    hook: 'UDAR',
    hookParts: [
      { key: 'U', text: 'utrudniona mowa – bełkocze, nie może znaleźć słów, nie rozumie' },
      { key: 'D', text: 'dłoń/ręka opadająca – nie utrzyma obu rąk w górze' },
      { key: 'A', text: 'asymetria ust – kącik opada, uśmiech jest krzywy' },
      { key: 'R', text: 'reaguj natychmiast – dzwoń 112' },
    ],
    recognize: ['poproś: „Proszę się uśmiechnąć, podnieść obie ręce i powtórzyć zdanie”', 'wystarczy jeden z objawów UDAR'],
    steps: [
      { icon: '📞', title: 'Dzwoń 112 natychmiast', detail: 'Powiedz: „podejrzewam udar”. Liczy się każda minuta – leczenie działa tylko w pierwszych godzinach.' },
      { icon: '🕐', title: 'Zapamiętaj godzinę', detail: 'Kiedy pojawiły się pierwsze objawy albo kiedy osoba była ostatnio zdrowa. Lekarze zapytają o to jako pierwsze.' },
      { icon: '🪑', title: 'Ułóż wygodnie i bądź obok', detail: 'Posadź lub połóż z lekko uniesioną głową. Uspokajaj.' },
      { icon: '🛌', title: 'Straci przytomność? Sprawdź oddech', detail: 'Oddycha – pozycja boczna. Nie oddycha – RKO.' },
    ],
    dont: ['Nie czekaj, aż objawy „przejdą”', 'Nie podawaj jedzenia, picia ani leków – mogą być problemy z połykaniem', 'Nie wieź samochodem – wezwij karetkę'],
    remember: 'U-D-A-R: mowa, ręka, usta – Reaguj, dzwoń 112.',
    call112: true,
    related: ['oddycha-nieprzytomny', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'zawal',
    title: 'Ból w klatce piersiowej (zawał?)',
    short: 'Ucisk lub ból w klatce trwa dłużej niż kilka minut.',
    icon: '💔',
    color: '#c8372d',
    hook: 'Siadaj · Dzwoń · Nie ruszaj się sam',
    recognize: ['ucisk, gniecenie, pieczenie w klatce dłużej niż kilka minut', 'ból promieniuje do ręki, szczęki, pleców lub brzucha', 'duszność, zimny pot, nudności, osłabienie'],
    steps: [
      { icon: '🪑', title: 'Posadź osobę', detail: 'Najlepiej w pozycji półsiedzącej, z podparciem pleców. Rozluźnij ciasne ubranie.' },
      { icon: '📞', title: 'Dzwoń 112', detail: 'Powiedz, że to silny ból w klatce piersiowej. Odpowiadaj na pytania dyspozytora.' },
      { icon: '💊', title: 'Aspiryna – tylko jeśli zaleci dyspozytor', detail: 'Dyspozytor może zalecić rozgryzienie tabletki kwasu acetylosalicylowego, jeśli osoba nie jest uczulona. Nie podawaj na własną rękę.' },
      { icon: '❤️', title: 'Straci przytomność i nie oddycha? RKO', detail: 'Połóż na plecach, zacznij uciskać, niech ktoś szuka defibrylatora (AED).' },
    ],
    dont: ['Nie pozwól iść ani jechać samemu do szpitala', 'Nie czekaj, „czy przejdzie”', 'Nie dawaj nic do jedzenia'],
    remember: 'Ból w klatce dłużej niż kilka minut – siadaj i dzwoń 112.',
    call112: true,
    related: ['nie-oddycha', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'krwotok',
    title: 'Silne krwawienie',
    short: 'Z rany mocno leje się lub tryska krew.',
    icon: '🩸',
    color: '#c8372d',
    hook: 'Uciśnij i nie puszczaj',
    recognize: ['krew szybko wypływa lub tryska', 'krwawienie nie słabnie'],
    steps: [
      { icon: '🧤', title: 'Zabezpiecz się', detail: 'Jeśli masz – załóż rękawiczki. Jeśli nie – użyj woreczka foliowego lub kilku warstw materiału.' },
      { icon: '✋', title: 'Uciśnij ranę mocno', detail: 'Przyłóż gazę, ręcznik lub koszulkę i dociśnij całą dłonią. Uciskaj bez przerwy.' },
      { icon: '📞', title: 'Dzwoń 112 (albo niech dzwoni ktoś obok)', detail: 'Nie odrywaj ręki od rany, żeby zadzwonić – włącz głośnik albo poproś kogoś.' },
      { icon: '➕', title: 'Przesiąka? Dołóż kolejną warstwę', detail: 'Nie zdejmuj pierwszego opatrunku – połóż następny na wierzch i dalej uciskaj.' },
      { icon: '🪢', title: 'Opaska uciskowa – gdy ucisk nie pomaga', detail: 'Przy masywnym krwotoku z ręki lub nogi, jeśli masz opaskę uciskową (staza taktyczna) i wiesz, jak jej użyć – załóż ją powyżej rany. Zapamiętaj godzinę.' },
    ],
    dont: ['Nie wyjmuj wbitych przedmiotów – obłóż je opatrunkiem', 'Nie zaglądaj co chwilę pod opatrunek', 'Nie podawaj nic do picia'],
    remember: 'Krew leci? Uciśnij mocno i nie puszczaj do przyjazdu karetki.',
    call112: true,
    related: ['jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'oparzenie',
    title: 'Oparzenie',
    short: 'Oparzenie wrzątkiem, ogniem, gorącą powierzchnią.',
    icon: '🔥',
    color: '#d9731f',
    hook: 'Woda przez 20 minut',
    hookParts: [
      { key: 'Chłodź', text: 'chłodną (nie lodowatą) wodą przez 20 minut' },
      { key: 'Zdejmij', text: 'pierścionki, zegarek – zanim pojawi się obrzęk' },
      { key: 'Okryj', text: 'luźno czystym opatrunkiem albo folią spożywczą' },
    ],
    recognize: ['zaczerwienienie, ból, pęcherze', 'skóra biała lub zwęglona – oparzenie głębokie'],
    steps: [
      { icon: '🚿', title: 'Chłodź wodą przez 20 minut', detail: 'Jak najszybciej, chłodną lub zimną – ale nie lodowatą – wodą. Zapamiętaj: dwadzieścia minut, nie dwie.' },
      { icon: '💍', title: 'Zdejmij biżuterię i zegarek', detail: 'Zanim skóra spuchnie. Nie odrywaj ubrania, które przykleiło się do skóry.' },
      { icon: '🩹', title: 'Okryj luźno', detail: 'Czystym, jałowym opatrunkiem albo folią spożywczą – nie owijaj ciasno.' },
      { icon: '📞', title: 'Kiedy 112 lub lekarz', detail: 'Duże oparzenie, twarz, dłonie, krocze, oparzenie dziecka lub seniora, oparzenie prądem lub chemiczne – nie zwlekaj.' },
    ],
    dont: ['Nie smaruj masłem, pastą do zębów, olejem ani maścią', 'Nie przykładaj lodu', 'Nie przebijaj pęcherzy'],
    remember: 'Oparzenie? Woda przez 20 minut – nic nie smaruj.',
    call112: false,
    related: ['jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'napad-astmy',
    title: 'Napad duszności przy astmie',
    short: 'Osoba z astmą nie może złapać tchu, świszczy.',
    icon: '🫁',
    color: '#5aa2c8',
    hook: 'Siad · Inhalator · Spokój',
    hookParts: [
      { key: 'Siad', text: 'prosto, lekko pochylony do przodu, z podparciem rąk' },
      { key: 'Inhalator', text: 'ratunkowy, ten przepisany przez lekarza' },
      { key: 'Spokój', text: 'spokojny głos i powolny oddech – panika nasila duszność' },
    ],
    recognize: ['świszczący oddech, kaszel', 'trudność z mówieniem pełnymi zdaniami', 'używa mięśni szyi i ramion do oddychania'],
    steps: [
      { icon: '🪑', title: 'Posadź prosto', detail: 'Lekko pochylony do przodu, łokcie oparte o kolana lub stół. Nie kładź na płasko.' },
      { icon: '💨', title: 'Pomóż użyć inhalatora ratunkowego', detail: 'Tego, który przepisał lekarz – w dawce, jaką zalecił. Jeśli jest komora inhalacyjna, użyj jej.' },
      { icon: '🧘', title: 'Uspokajaj', detail: 'Mów spokojnie, zachęcaj do powolnego wydechu – np. przez lekko złączone usta.' },
      { icon: '📞', title: 'Dzwoń 112, gdy', detail: 'inhalator nie pomaga, osoba nie może mówić, sinieje, jest coraz bardziej zmęczona albo nie ma przy sobie inhalatora.' },
    ],
    dont: ['Nie kładź osoby na płasko', 'Nie zostawiaj jej samej', 'Nie czekaj zbyt długo, jeśli lek nie działa'],
    remember: 'Astma: siad, inhalator, spokój. Nie pomaga – 112.',
    call112: false,
    related: ['jak-dzwonic-112', 'anafilaksja'],
    reviewed: false,
  },
  {
    slug: 'drgawki',
    title: 'Napad drgawek',
    short: 'Ktoś upada i ma drgawki całego ciała.',
    icon: '⚡',
    color: '#d4a20f',
    hook: 'Chroń · Nie trzymaj · Licz czas',
    recognize: ['nagły upadek, sztywnienie, rytmiczne drgawki', 'może się ślinić, zsinieć, oddać mocz'],
    steps: [
      { icon: '🛡️', title: 'Chroń przed urazem', detail: 'Odsuń twarde i ostre przedmioty. Podłóż coś miękkiego pod głowę.' },
      { icon: '🙅', title: 'Nie przytrzymuj', detail: 'Nie powstrzymuj ruchów i nie wkładaj niczego do ust.' },
      { icon: '⏱️', title: 'Zmierz czas', detail: 'Spójrz na zegarek albo włącz stoper w telefonie.' },
      { icon: '📞', title: 'Dzwoń 112, gdy', detail: 'drgawki trwają ponad 5 minut, to pierwszy napad, napady się powtarzają, osoba doznała urazu, jest w ciąży albo nie odzyskuje przytomności.' },
      { icon: '↪️', title: 'Po napadzie – na bok', detail: 'Gdy drgawki ustąpią, sprawdź oddech i ułóż w pozycji bocznej. Zostań obok, aż osoba w pełni się ocknie.' },
    ],
    dont: ['Nie wkładaj niczego do ust – ani palców, ani łyżki', 'Nie przytrzymuj na siłę', 'Nie podawaj nic do picia, dopóki osoba w pełni nie dojdzie do siebie'],
    remember: 'Drgawki: chroń głowę, nie trzymaj, licz czas. Ponad 5 minut – 112.',
    call112: false,
    related: ['oddycha-nieprzytomny', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'anafilaksja',
    title: 'Ciężka reakcja alergiczna',
    short: 'Po użądleniu, jedzeniu lub leku puchnie twarz i brakuje tchu.',
    icon: '🐝',
    color: '#c8372d',
    hook: 'Udo · Adrenalina · 112',
    recognize: ['obrzęk twarzy, ust, języka', 'duszność, świszczący oddech, chrypka', 'pokrzywka, zawroty głowy, osłabienie – po użądleniu, jedzeniu lub leku'],
    steps: [
      { icon: '💉', title: 'Adrenalina w udo', detail: 'Jeśli osoba ma autostrzykawkę z adrenaliną – pomóż ją podać w zewnętrzną część uda, zgodnie z instrukcją na opakowaniu. Można przez ubranie.' },
      { icon: '📞', title: 'Dzwoń 112', detail: 'Powiedz: „ciężka reakcja alergiczna” i czy adrenalina została podana.' },
      { icon: '🛌', title: 'Ułóż odpowiednio', detail: 'Z dusznością – pozycja siedząca. Słabnie lub jest blada – połóż na plecach z uniesionymi nogami.' },
      { icon: '🔁', title: 'Druga dawka po 5 minutach', detail: 'Jeśli nie ma poprawy, a jest druga autostrzykawka – podaj ją po ok. 5 minutach.' },
    ],
    dont: ['Nie każ osobie wstawać i chodzić', 'Nie czekaj, aż leki przeciwhistaminowe zadziałają – w ciężkiej reakcji liczy się adrenalina', 'Nie zostawiaj osoby samej'],
    remember: 'Puchnie i dusi się? Udo – adrenalina – 112.',
    call112: true,
    related: ['napad-astmy', 'jak-dzwonic-112'],
    reviewed: false,
  },
  {
    slug: 'omdlenie',
    title: 'Zasłabnięcie i omdlenie',
    short: 'Robi się słabo, ciemno przed oczami albo ktoś mdleje.',
    icon: '😵',
    color: '#3e8e5e',
    hook: 'Kucnij · Napnij · Połóż',
    recognize: ['robi się słabo, ciemno przed oczami, szumi w uszach', 'bladość, pot', 'krótka utrata przytomności'],
    steps: [
      { icon: '🧎', title: 'Czujesz, że słabniesz? Kucnij lub usiądź', detail: 'Napnij mocno mięśnie nóg, skrzyżuj nogi albo zaciśnij dłonie – to pomaga utrzymać ciśnienie.' },
      { icon: '🛌', title: 'Ktoś zemdlał? Połóż na plecach', detail: 'Zwykle przytomność wraca w ciągu chwili. Niech poleży kilka minut i powoli usiądzie.' },
      { icon: '👂', title: 'Nie odzyskuje przytomności? Sprawdź oddech', detail: 'Oddycha – pozycja boczna i 112. Nie oddycha – RKO.' },
      { icon: '📞', title: 'Dzwoń 112, gdy', detail: 'omdlenie było przy wysiłku, z bólem w klatce lub kołataniem serca, u osoby z chorobą serca, po urazie głowy albo przytomność nie wraca.' },
    ],
    dont: ['Nie podnoś na siłę do pozycji stojącej', 'Nie podawaj nic do picia nieprzytomnej osobie', 'Nie lekceważ omdlenia przy wysiłku'],
    remember: 'Słabo? Kucnij i napnij mięśnie. Zemdlał? Połóż i obserwuj.',
    call112: false,
    related: ['oddycha-nieprzytomny', 'hipoglikemia'],
    reviewed: false,
  },
  {
    slug: 'hipoglikemia',
    title: 'Niski cukier u osoby z cukrzycą',
    short: 'Osoba z cukrzycą drży, poci się, dziwnie się zachowuje.',
    icon: '🍬',
    color: '#d4a20f',
    hook: 'Przytomny? Daj cukier',
    recognize: ['drżenie, poty, bladość', 'głód, rozdrażnienie, splątanie, dziwne zachowanie', 'osoba choruje na cukrzycę'],
    steps: [
      { icon: '🍬', title: 'Przytomna i może połykać? Daj cukier', detail: 'Tabletki z glukozą, słodki napój (nie dietetyczny), cukierki lub kostki cukru.' },
      { icon: '⏱️', title: 'Odczekaj 15 minut', detail: 'Jeśli nie ma poprawy – podaj cukier jeszcze raz. Jeśli dalej źle – dzwoń 112.' },
      { icon: '🥪', title: 'Lepiej? Coś do zjedzenia', detail: 'Kanapka lub inny posiłek, żeby cukier znowu nie spadł.' },
      { icon: '🛌', title: 'Nieprzytomna? Nic do ust', detail: 'Dzwoń 112. Oddycha – pozycja boczna. Nie oddycha – RKO.' },
    ],
    dont: ['Nie wlewaj niczego do ust nieprzytomnej osobie', 'Nie podawaj napojów „zero” ani słodzików – nie podniosą cukru', 'Nie zostawiaj osoby samej, dopóki nie dojdzie do siebie'],
    remember: 'Cukrzyk dziwnie się zachowuje? Przytomny – cukier. Nieprzytomny – 112.',
    call112: false,
    related: ['omdlenie', 'oddycha-nieprzytomny'],
    reviewed: false,
  },
  {
    slug: 'jak-dzwonic-112',
    title: 'Jak dzwonić na 112',
    short: 'Co powiedzieć dyspozytorowi, żeby karetka przyjechała szybko.',
    icon: '📞',
    color: '#1f5e5b',
    hook: 'Gdzie · Co · Kto',
    hookParts: [
      { key: 'Gdzie', text: 'dokładny adres, piętro, charakterystyczne miejsce' },
      { key: 'Co', text: 'co się stało, ile osób, czy oddychają i są przytomne' },
      { key: 'Kto', text: 'kim jesteś i Twój numer telefonu' },
    ],
    recognize: ['112 – bezpłatny numer alarmowy', '999 – pogotowie ratunkowe'],
    steps: [
      { icon: '📍', title: 'Gdzie jesteś', detail: 'Adres, piętro, kod do klatki. Na trasie – kierunek jazdy i najbliższy słupek lub zjazd.' },
      { icon: '🩺', title: 'Co się stało', detail: 'Ile osób potrzebuje pomocy, czy są przytomne, czy oddychają.' },
      { icon: '🙋', title: 'Kto dzwoni', detail: 'Twoje imię i numer telefonu – na wypadek, gdyby połączenie się przerwało.' },
      { icon: '🔊', title: 'Włącz głośnik', detail: 'Ręce będą Ci potrzebne. Dyspozytor może prowadzić Cię krok po kroku.' },
      { icon: '⏳', title: 'Nie rozłączaj się pierwszy', detail: 'Zakończ rozmowę dopiero, gdy dyspozytor na to pozwoli.' },
      { icon: '🚪', title: 'Poproś kogoś o pomoc', detail: 'Niech ktoś przyniesie AED, otworzy drzwi i wyjdzie naprzeciw karetce.' },
    ],
    dont: ['Nie rozłączaj się, zanim dyspozytor pozwoli', 'Nie blokuj telefonu po rozmowie – mogą oddzwonić', 'Nie bój się, że „to nic poważnego” – ocenę zostaw dyspozytorowi'],
    remember: 'Gdzie – Co – Kto. Głośnik. Nie rozłączaj się pierwszy.',
    call112: true,
    reviewed: false,
  },
];

export function getAid(slug: string): AidScenario | undefined {
  return firstAid.find((a) => a.slug === slug);
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explain: string;
  link: string;
}

export const quiz: QuizQuestion[] = [
  {
    q: 'Starszy pan leży na chodniku. Nie reaguje, oddycha rzadko i chrapliwie. Co robisz?',
    options: ['Układam go na boku i czekam', 'Dzwonię 112 i zaczynam uciskać klatkę piersiową', 'Szukam tętna na szyi'],
    correct: 1,
    explain: 'Rzadkie, chrapliwe westchnięcia to nie jest normalny oddech. Dzwoń 112 i uciskaj: 30 : 2 albo same uciśnięcia.',
    link: '/pierwsza-pomoc/nie-oddycha',
  },
  {
    q: 'Koleżanka przy obiedzie łapie się za szyję, nie może mówić ani kaszleć.',
    options: ['Daję jej wodę do picia', '5 uderzeń w plecy, potem 5 uciśnięć nadbrzusza', 'Każę jej się położyć'],
    correct: 1,
    explain: 'Hasło: 5 + 5. Pięć w plecy, pięć w brzuch – na zmianę, aż ciało obce wyleci.',
    link: '/pierwsza-pomoc/zadlawienie',
  },
  {
    q: 'Tata nagle mówi niewyraźnie, a kącik ust mu opadł. Co teraz?',
    options: ['Daję mu aspirynę i obserwuję', 'Czekam godzinę, czy przejdzie', 'Dzwonię 112 i zapamiętuję godzinę początku objawów'],
    correct: 2,
    explain: 'UDAR: Utrudniona mowa, Dłoń opadająca, Asymetria ust, Reaguj – 112. Nic nie podawaj do ust.',
    link: '/pierwsza-pomoc/udar',
  },
  {
    q: 'Oparzyłeś dłoń wrzątkiem. Jak długo chłodzić ją wodą?',
    options: ['Ok. 2 minuty', 'Ok. 20 minut', 'Wcale – posmarować masłem'],
    correct: 1,
    explain: 'Woda przez 20 minut – chłodna, nie lodowata. Niczego nie smaruj.',
    link: '/pierwsza-pomoc/oparzenie',
  },
  {
    q: 'Ktoś ma drgawki na podłodze. Co robisz?',
    options: ['Wkładam mu coś do ust, żeby nie przygryzł języka', 'Przytrzymuję mocno ręce i nogi', 'Chronię głowę, odsuwam przedmioty i mierzę czas'],
    correct: 2,
    explain: 'Chroń – nie trzymaj – licz czas. Ponad 5 minut albo pierwszy napad – dzwoń 112.',
    link: '/pierwsza-pomoc/drgawki',
  },
  {
    q: 'Dzwonisz na 112. Co mówisz najpierw?',
    options: ['Gdzie jesteś i co się stało', 'Swoje imię i nazwisko', 'Pytam, ile potrwa przyjazd'],
    correct: 0,
    explain: 'Gdzie – Co – Kto. Włącz głośnik i nie rozłączaj się pierwszy.',
    link: '/pierwsza-pomoc/jak-dzwonic-112',
  },
  {
    q: 'Po użądleniu przez osę kolega ma spuchniętą twarz i świszczący oddech. Ma przy sobie autostrzykawkę z adrenaliną.',
    options: ['Pomagam podać adrenalinę w udo i dzwonię 112', 'Daję mu tabletkę na alergię i czekamy', 'Każę mu się przejść na świeże powietrze'],
    correct: 0,
    explain: 'Udo – adrenalina – 112. W ciężkiej reakcji alergicznej liczy się adrenalina.',
    link: '/pierwsza-pomoc/anafilaksja',
  },
  {
    q: 'Znajoma z astmą nie może złapać tchu. Jak ją ułożysz?',
    options: ['Na płasko na plecach', 'Na siedząco, lekko pochyloną do przodu', 'Na boku'],
    correct: 1,
    explain: 'Siad – inhalator – spokój. Nie kładź na płasko. Inhalator nie pomaga – dzwoń 112.',
    link: '/pierwsza-pomoc/napad-astmy',
  },
];
