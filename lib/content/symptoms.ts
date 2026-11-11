// „Do kogo z tym?” – od objawu do właściwego lekarza.
// To NIE jest narzędzie diagnostyczne. Każda karta zaczyna się od sygnałów alarmowych.
// Wersja robocza – do weryfikacji przez lekarza.

export type RegionId =
  | 'glowa'
  | 'szyja'
  | 'klatka'
  | 'brzuch'
  | 'miednica'
  | 'plecy'
  | 'konczyny'
  | 'skora'
  | 'ogolne'
  | 'psychika';

export interface Region {
  id: RegionId;
  name: string;
  icon: string;
}

export const regions: Region[] = [
  { id: 'glowa', name: 'Głowa', icon: '🧠' },
  { id: 'szyja', name: 'Szyja i gardło', icon: '🗣️' },
  { id: 'klatka', name: 'Klatka piersiowa', icon: '🫁' },
  { id: 'brzuch', name: 'Brzuch', icon: '🫃' },
  { id: 'miednica', name: 'Podbrzusze i drogi moczowe', icon: '💧' },
  { id: 'plecy', name: 'Plecy', icon: '🧍' },
  { id: 'konczyny', name: 'Ręce i nogi', icon: '🦵' },
  { id: 'skora', name: 'Skóra', icon: '✋' },
  { id: 'ogolne', name: 'Całe ciało', icon: '🌡️' },
  { id: 'psychika', name: 'Samopoczucie i sen', icon: '🌙' },
];

export interface SymptomSpecialist {
  slug: string;
  when: string;
}

export interface Symptom {
  slug: string;
  name: string;
  region: RegionId;
  keywords: string[];
  intro: string;
  urgent: string[];
  firstStep: { specialist: string; text: string };
  specialists: SymptomSpecialist[];
  tests: string[];
  doctorAsks: string[];
  kompas?: string;
  organs?: string[];
  reviewed: boolean;
}

export const symptoms: Symptom[] = [
  // ---------- głowa ----------
  {
    slug: 'bol-glowy',
    name: 'Ból głowy',
    region: 'glowa',
    keywords: ['ból głowy', 'migrena', 'głowa boli', 'ból skroni'],
    intro: 'Najczęściej to ból napięciowy lub migrena, ale nowy albo nietypowy ból głowy zawsze warto omówić z lekarzem.',
    urgent: [
      'nagły, bardzo silny ból „jak uderzenie pioruna”',
      'opadający kącik ust, osłabienie ręki lub nogi, zaburzenia mowy lub widzenia',
      'ból z gorączką i sztywnością karku',
      'ból po urazie głowy, z wymiotami lub sennością',
    ],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni rodzaj bólu, zmierzy ciśnienie i zdecyduje o dalszej diagnostyce.' },
    specialists: [
      { slug: 'neurolog', when: 'nawracające, nietypowe lub nasilające się bóle, objawy neurologiczne' },
      { slug: 'okulista', when: 'ból z pogorszeniem widzenia lub bólem oka' },
      { slug: 'laryngolog', when: 'ból okolicy czoła i policzków z zatkanym nosem' },
    ],
    tests: ['pomiar ciśnienia', 'badanie dna oka', 'w razie potrzeby tomografia lub rezonans głowy'],
    doctorAsks: ['Od kiedy i jak często boli?', 'Gdzie dokładnie i jaki to ból (pulsujący, uciskający)?', 'Co go wywołuje i co pomaga?', 'Ile razy w miesiącu bierzesz leki przeciwbólowe?'],
    kompas: 'bol-glowy',
    organs: ['mozg'],
    reviewed: false,
  },
  {
    slug: 'zawroty-glowy',
    name: 'Zawroty głowy',
    region: 'glowa',
    keywords: ['zawroty głowy', 'kręci mi się w głowie', 'błędnik', 'zaburzenia równowagi'],
    intro: 'Zawroty mogą pochodzić z błędnika w uchu, z układu nerwowego, z serca albo wynikać np. ze spadku ciśnienia.',
    urgent: ['zawroty z zaburzeniami mowy, osłabieniem połowy ciała lub podwójnym widzeniem', 'zawroty z bólem w klatce piersiowej lub kołataniem serca', 'utrata przytomności'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – zmierzy ciśnienie, zrobi EKG i podstawowe badania.' },
    specialists: [
      { slug: 'laryngolog', when: 'zawroty wirowe przy zmianie pozycji głowy, szumy, pogorszenie słuchu' },
      { slug: 'neurolog', when: 'zaburzenia równowagi, drętwienia, inne objawy neurologiczne' },
      { slug: 'kardiolog', when: 'zawroty z kołataniem serca lub uczuciem bliskiego omdlenia' },
    ],
    tests: ['pomiar ciśnienia na leżąco i na stojąco', 'EKG', 'morfologia', 'badanie słuchu i błędnika'],
    doctorAsks: ['Czy otoczenie wiruje, czy raczej robi się „słabo”?', 'W jakiej sytuacji się pojawiają?', 'Jak długo trwają?', 'Jakie leki przyjmujesz (szczególnie na ciśnienie)?'],
    organs: ['mozg', 'serce'],
    reviewed: false,
  },
  {
    slug: 'problemy-ze-wzrokiem',
    name: 'Pogorszenie widzenia',
    region: 'glowa',
    keywords: ['wzrok', 'widzenie', 'mroczki', 'błyski', 'oko', 'okulary'],
    intro: 'Stopniowe pogorszenie ostrości to najczęściej wada wzroku, ale nagłe zmiany widzenia wymagają pilnej oceny.',
    urgent: ['nagła utrata lub zamglenie widzenia, zwłaszcza w jednym oku', 'błyski i „kurtyna” zasłaniająca część pola widzenia', 'silny ból oka z zaczerwienieniem i nudnościami'],
    firstStep: { specialist: 'okulista', text: 'Do doboru okularów – optometrysta (bez skierowania). Przy innych dolegliwościach – okulista ze skierowaniem od lekarza rodzinnego.' },
    specialists: [{ slug: 'okulista', when: 'ból, zaczerwienienie, mroczki, kontrola przy cukrzycy lub nadciśnieniu' }],
    tests: ['badanie ostrości wzroku', 'pomiar ciśnienia w oku', 'badanie dna oka'],
    doctorAsks: ['Czy pogorszenie było nagłe czy stopniowe?', 'Jedno czy oba oczy?', 'Czy chorujesz na cukrzycę lub nadciśnienie?'],
    reviewed: false,
  },
  {
    slug: 'szumy-w-uszach',
    name: 'Szumy w uszach, gorszy słuch',
    region: 'glowa',
    keywords: ['szumy w uszach', 'piszczy w uchu', 'słuch', 'niedosłuch', 'ucho'],
    intro: 'Szumy i pogorszenie słuchu mają wiele przyczyn – od czopu woskowinowego po uszkodzenie słuchu hałasem.',
    urgent: ['nagła utrata słuchu w jednym uchu – zgłoś się do lekarza jak najszybciej, najlepiej tego samego dnia', 'szumy z zawrotami, zaburzeniami mowy lub osłabieniem połowy ciała'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – obejrzy ucho i usunie woskowinę, jeśli to ona jest przyczyną.' },
    specialists: [{ slug: 'laryngolog', when: 'utrzymujące się szumy, pogorszenie słuchu, zawroty' }],
    tests: ['badanie otoskopem', 'audiometria (badanie słuchu)'],
    doctorAsks: ['Od kiedy?', 'Jedno czy oba uszy?', 'Czy pracujesz w hałasie?', 'Czy szumy pulsują w rytm serca?'],
    reviewed: false,
  },
  {
    slug: 'katar-zatoki',
    name: 'Przewlekły katar, zatkany nos',
    region: 'glowa',
    keywords: ['katar', 'zatoki', 'zatkany nos', 'ból zatok', 'spływanie wydzieliny'],
    intro: 'Katar trwający tygodniami to często alergia albo przewlekłe zapalenie zatok. Spływanie wydzieliny po tylnej ścianie gardła bywa przyczyną przewlekłego kaszlu.',
    urgent: ['obrzęk powieki lub okolicy oka, zaburzenia widzenia przy zapaleniu zatok', 'silny ból głowy z gorączką i sztywnością karku'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni, czy to infekcja, alergia czy problem z zatokami.' },
    specialists: [
      { slug: 'laryngolog', when: 'objawy dłużej niż 12 tygodni, polipy, skrzywiona przegroda' },
      { slug: 'alergolog', when: 'objawy sezonowe, kichanie, swędzenie oczu' },
    ],
    tests: ['endoskopia nosa', 'testy alergiczne', 'tomografia zatok (u laryngologa)'],
    doctorAsks: ['Od jak dawna?', 'Czy objawy wracają o tej samej porze roku?', 'Jakich kropli do nosa używasz i jak długo?'],
    reviewed: false,
  },

  // ---------- szyja ----------
  {
    slug: 'chrypka',
    name: 'Chrypka',
    region: 'szyja',
    keywords: ['chrypka', 'zachrypnięty głos', 'głos', 'krtań'],
    intro: 'Krótka chrypka przy infekcji mija sama. Chrypka trwająca ponad 3 tygodnie wymaga obejrzenia krtani.',
    urgent: ['chrypka z dusznością, świstem przy wdechu lub trudnością w połykaniu'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – a gdy chrypka trwa ponad 3 tygodnie, skierowanie do laryngologa.' },
    specialists: [
      { slug: 'laryngolog', when: 'chrypka ponad 3 tygodnie, szczególnie u palaczy' },
      { slug: 'gastrolog', when: 'chrypka z zgagą i cofaniem się treści żołądkowej' },
    ],
    tests: ['laryngoskopia'],
    doctorAsks: ['Od kiedy?', 'Czy palisz?', 'Czy dużo mówisz zawodowo?', 'Czy masz zgagę?'],
    organs: ['tchawica-i-oskrzela'],
    reviewed: false,
  },
  {
    slug: 'guzek-na-szyi',
    name: 'Guzek lub powiększenie szyi',
    region: 'szyja',
    keywords: ['guzek na szyi', 'węzeł chłonny', 'tarczyca', 'wole', 'zgrubienie szyi'],
    intro: 'Najczęściej to powiększony węzeł chłonny przy infekcji albo zmiana w tarczycy. Guzek, który nie znika po kilku tygodniach, trzeba zbadać.',
    urgent: ['szybko rosnący guz z dusznością lub trudnością w połykaniu'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – zbada szyję, zleci USG i badania krwi (np. TSH, morfologię).' },
    specialists: [
      { slug: 'endokrynolog', when: 'guzek tarczycy, nieprawidłowe TSH' },
      { slug: 'laryngolog', when: 'guzek poza tarczycą, chrypka' },
      { slug: 'hematolog', when: 'powiększone węzły w kilku miejscach, nieprawidłowa morfologia' },
    ],
    tests: ['USG szyi i tarczycy', 'TSH', 'morfologia'],
    doctorAsks: ['Od kiedy go wyczuwasz?', 'Czy rośnie?', 'Czy boli?', 'Czy masz gorączkę, nocne poty, chudniesz?'],
    organs: ['tarczyca'],
    reviewed: false,
  },

  // ---------- klatka piersiowa ----------
  {
    slug: 'kaszel',
    name: 'Kaszel',
    region: 'klatka',
    keywords: ['kaszel', 'kaszlę', 'suchy kaszel', 'mokry kaszel', 'flegma', 'odkrztuszanie'],
    intro: 'Kaszel do 3 tygodni to najczęściej infekcja. Trwający dłużej warto wyjaśnić – przyczyna nie zawsze leży w płucach.',
    urgent: ['ciężka duszność, sinienie ust', 'odkrztuszanie większej ilości krwi', 'ból w klatce piersiowej'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – osłucha płuca i przy kaszlu ponad 3 tygodnie zwykle zleci RTG klatki piersiowej.' },
    specialists: [
      { slug: 'pulmonolog', when: 'kaszel ponad 8 tygodni, palenie, duszność, zmiany w RTG' },
      { slug: 'laryngolog', when: 'spływanie wydzieliny z nosa, chrypka' },
      { slug: 'alergolog', when: 'kaszel sezonowy lub po kontakcie z alergenem' },
      { slug: 'gastrolog', when: 'kaszel z zgagą, nasilający się po jedzeniu i w nocy' },
    ],
    tests: ['RTG klatki piersiowej', 'spirometria', 'morfologia'],
    doctorAsks: ['Od kiedy kaszlesz?', 'Suchy czy z odkrztuszaniem?', 'Czy palisz lub paliłeś(-aś)?', 'Jakie leki przyjmujesz – zwłaszcza na ciśnienie?'],
    kompas: 'kaszel',
    organs: ['tchawica-i-oskrzela', 'pluca'],
    reviewed: false,
  },
  {
    slug: 'dusznosc',
    name: 'Duszność, zadyszka',
    region: 'klatka',
    keywords: ['duszność', 'zadyszka', 'brak tchu', 'nie mogę złapać powietrza', 'świszczący oddech'],
    intro: 'Duszność może mieć przyczynę w płucach, w sercu, a także np. w niedokrwistości. Narastająca zadyszka przy wysiłku to sygnał, by się zbadać.',
    urgent: ['nagła, ciężka duszność', 'sine usta, trudność z powiedzeniem zdania', 'duszność z bólem w klatce piersiowej', 'lek ratunkowy na astmę nie pomaga'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – osłucha serce i płuca, zrobi EKG, zleci RTG i badania krwi.' },
    specialists: [
      { slug: 'pulmonolog', when: 'świszczący oddech, palenie, podejrzenie astmy lub POChP' },
      { slug: 'kardiolog', when: 'duszność z obrzękami nóg, kołataniem, w pozycji leżącej' },
      { slug: 'alergolog', when: 'duszność po kontakcie z alergenem' },
    ],
    tests: ['spirometria', 'RTG klatki piersiowej', 'EKG', 'morfologia', 'pulsoksymetria'],
    doctorAsks: ['Przy jakim wysiłku się pojawia?', 'Czy w nocy musisz spać na kilku poduszkach?', 'Czy palisz?', 'Czy puchną Ci nogi?'],
    kompas: 'dusznosc',
    organs: ['pluca', 'serce'],
    reviewed: false,
  },
  {
    slug: 'bol-w-klatce',
    name: 'Ból w klatce piersiowej',
    region: 'klatka',
    keywords: ['ból w klatce', 'ucisk w klatce', 'kłucie w klatce', 'ból serca', 'ból za mostkiem'],
    intro: 'Ból w klatce może pochodzić z serca, płuc, przełyku albo mięśni i żeber. Bólu sercowego nie wolno przeczekiwać.',
    urgent: ['ucisk, gniecenie lub pieczenie trwające dłużej niż kilka minut', 'ból promieniujący do ręki, szczęki lub pleców', 'ból z dusznością, potami, nudnościami lub omdleniem', 'nagły, rozdzierający ból w klatce lub plecach'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Jeśli nie ma sygnałów alarmowych – lekarz rodzinny, który zrobi EKG i oceni przyczynę.' },
    specialists: [
      { slug: 'kardiolog', when: 'ból przy wysiłku, nieprawidłowe EKG, czynniki ryzyka chorób serca' },
      { slug: 'pulmonolog', when: 'ból nasilający się przy oddychaniu, kaszel, zmiany w RTG' },
      { slug: 'gastrolog', when: 'pieczenie za mostkiem po jedzeniu, zgaga' },
      { slug: 'ortopeda', when: 'ból zależny od ruchu i ucisku, po urazie' },
    ],
    tests: ['EKG', 'troponina (w trybie pilnym)', 'RTG klatki piersiowej', 'próba wysiłkowa lub echo serca'],
    doctorAsks: ['Jaki to ból: ucisk, kłucie, pieczenie?', 'Czy pojawia się przy wysiłku?', 'Czy zmienia się przy oddychaniu lub ruchu?', 'Jak długo trwa?'],
    kompas: 'bol-w-klatce',
    organs: ['serce', 'pluca', 'aorta'],
    reviewed: false,
  },
  {
    slug: 'kolatanie-serca',
    name: 'Kołatanie serca',
    region: 'klatka',
    keywords: ['kołatanie serca', 'serce wali', 'nierówne bicie serca', 'arytmia', 'przeskakuje serce'],
    intro: 'Pojedyncze „przeskoki” zdarzają się wielu zdrowym osobom. Napady szybkiego lub nierównego bicia serca warto zbadać.',
    urgent: ['kołatanie z bólem w klatce, dusznością lub omdleniem', 'bardzo szybkie bicie serca, które nie ustępuje'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – EKG, badanie TSH, morfologia i elektrolity.' },
    specialists: [
      { slug: 'kardiolog', when: 'nawracające napady, nieprawidłowe EKG, omdlenia' },
      { slug: 'endokrynolog', when: 'nieprawidłowe TSH' },
    ],
    tests: ['EKG', 'Holter EKG', 'TSH', 'morfologia i elektrolity'],
    doctorAsks: ['Jak często i jak długo trwa?', 'Czy rytm jest szybki, nierówny?', 'Ile pijesz kawy, alkoholu?', 'Czy przyjmujesz leki lub suplementy pobudzające?'],
    organs: ['serce', 'tarczyca'],
    reviewed: false,
  },
  {
    slug: 'chrapanie-bezdechy',
    name: 'Chrapanie i przerwy w oddychaniu w nocy',
    region: 'klatka',
    keywords: ['chrapanie', 'bezdech', 'przerwy w oddychaniu', 'senność w dzień', 'chrapię'],
    intro: 'Głośne chrapanie z przerwami w oddychaniu i sennością w ciągu dnia może oznaczać obturacyjny bezdech senny – chorobę, która obciąża serce.',
    urgent: ['zasypianie za kierownicą – nie prowadź, dopóki nie zostaniesz zbadany'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni ryzyko, zmierzy ciśnienie i skieruje na badanie snu.' },
    specialists: [
      { slug: 'pulmonolog', when: 'podejrzenie bezdechu sennego – badanie snu (poligrafia)' },
      { slug: 'laryngolog', when: 'niedrożny nos, powiększone migdałki' },
    ],
    tests: ['poligrafia lub polisomnografia (badanie snu)', 'pomiar ciśnienia'],
    doctorAsks: ['Czy ktoś zauważył, że przestajesz oddychać w nocy?', 'Czy jesteś senny(-a) w ciągu dnia?', 'Czy budzisz się z bólem głowy?', 'Czy masz nadciśnienie?'],
    organs: ['tchawica-i-oskrzela', 'pluca'],
    reviewed: false,
  },
  {
    slug: 'krwioplucie',
    name: 'Krew w plwocinie',
    region: 'klatka',
    keywords: ['krwioplucie', 'krew w plwocinie', 'odkrztuszam krew'],
    intro: 'Każde krwioplucie wymaga oceny lekarza – zwłaszcza u osób palących.',
    urgent: ['odkrztuszanie większej ilości krwi (np. łyżki i więcej)', 'krwioplucie z dusznością'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny w ciągu kilku dni – zwykle zleca RTG klatki piersiowej.' },
    specialists: [{ slug: 'pulmonolog', when: 'powtarzające się krwioplucie, palenie, zmiany w RTG' }],
    tests: ['RTG klatki piersiowej', 'tomografia klatki piersiowej', 'morfologia, badania krzepnięcia'],
    doctorAsks: ['Ile krwi i jak często?', 'Czy palisz?', 'Czy przyjmujesz leki przeciwkrzepliwe?', 'Czy chudniesz, masz nocne poty?'],
    kompas: 'krwioplucie',
    organs: ['pluca'],
    reviewed: false,
  },

  // ---------- brzuch ----------
  {
    slug: 'bol-brzucha',
    name: 'Ból brzucha',
    region: 'brzuch',
    keywords: ['ból brzucha', 'brzuch boli', 'ból w nadbrzuszu', 'skurcze brzucha'],
    intro: 'O tym, do kogo iść, często decyduje miejsce bólu. Ból brzucha może pochodzić z żołądka, jelit, wątroby, trzustki, ale też z nerek czy narządów rodnych.',
    urgent: ['nagły, bardzo silny ból, twardy brzuch', 'wymioty krwią lub „fusami”, czarne smoliste stolce', 'ból z wysoką gorączką i wymiotami', 'ból brzucha w ciąży lub przy możliwej ciąży'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – zbada brzuch, zleci badania krwi i USG.' },
    specialists: [
      { slug: 'gastrolog', when: 'ból w nadbrzuszu, zgaga, zmiana rytmu wypróżnień' },
      { slug: 'chirurg', when: 'kamica żółciowa, przepuklina' },
      { slug: 'ginekolog', when: 'ból w podbrzuszu u kobiet, związek z cyklem' },
      { slug: 'urolog', when: 'ból w boku promieniujący do pachwiny' },
    ],
    tests: ['USG jamy brzusznej', 'morfologia, CRP, próby wątrobowe, lipaza', 'badanie moczu'],
    doctorAsks: ['Gdzie dokładnie boli?', 'Czy ból ma związek z jedzeniem?', 'Jak wyglądają stolce?', 'Czy masz gorączkę lub wymioty?'],
    kompas: 'bol-brzucha',
    organs: ['zoladek', 'jelita', 'watroba', 'trzustka'],
    reviewed: false,
  },
  {
    slug: 'zgaga',
    name: 'Zgaga i pieczenie za mostkiem',
    region: 'brzuch',
    keywords: ['zgaga', 'refluks', 'pieczenie za mostkiem', 'kwaśne odbijanie', 'cofanie się treści'],
    intro: 'Zgaga to najczęściej refluks. Może dawać też przewlekły kaszel i chrypkę.',
    urgent: ['pieczenie z uciskiem w klatce, dusznością lub potami – może to być serce', 'wymioty krwią, czarne stolce'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – dobierze leczenie i oceni, czy potrzebna jest gastroskopia.' },
    specialists: [{ slug: 'gastrolog', when: 'zgaga częściej niż 2 razy w tygodniu mimo leczenia, trudności w połykaniu, chudnięcie' }],
    tests: ['gastroskopia', 'test na Helicobacter pylori'],
    doctorAsks: ['Jak często?', 'Czy nasila się po jedzeniu lub w pozycji leżącej?', 'Czy masz kłopot z połykaniem?', 'Jakie leki przyjmujesz?'],
    organs: ['zoladek', 'przepona'],
    reviewed: false,
  },
  {
    slug: 'zmiana-wyproznien',
    name: 'Zmiana rytmu wypróżnień, krew w stolcu',
    region: 'brzuch',
    keywords: ['biegunka', 'zaparcia', 'krew w stolcu', 'zmiana wypróżnień', 'czarny stolec'],
    intro: 'Zmiana rytmu wypróżnień trwająca kilka tygodni lub krew w stolcu, zwłaszcza po 50. roku życia, wymagają diagnostyki.',
    urgent: ['czarne, smoliste stolce lub obfite krwawienie', 'silny ból brzucha z brakiem gazów i wymiotami'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – badania krwi, badanie per rectum, skierowanie na kolonoskopię w razie potrzeby.' },
    specialists: [
      { slug: 'gastrolog', when: 'utrzymujące się zmiany, krew w stolcu, niedokrwistość' },
      { slug: 'chirurg', when: 'hemoroidy, szczelina odbytu' },
    ],
    tests: ['morfologia', 'kolonoskopia', 'badanie kału'],
    doctorAsks: ['Od kiedy?', 'Jak wygląda krew – jasna czy ciemna?', 'Czy chudniesz?', 'Czy w rodzinie był rak jelita grubego?'],
    organs: ['jelita'],
    reviewed: false,
  },

  // ---------- podbrzusze i drogi moczowe ----------
  {
    slug: 'problemy-z-oddawaniem-moczu',
    name: 'Pieczenie przy oddawaniu moczu, krew w moczu',
    region: 'miednica',
    keywords: ['pieczenie przy sikaniu', 'zapalenie pęcherza', 'krew w moczu', 'częste oddawanie moczu', 'mocz'],
    intro: 'Pieczenie i częste parcie to najczęściej infekcja dróg moczowych. Krew w moczu zawsze wymaga wyjaśnienia.',
    urgent: ['gorączka z dreszczami i bólem w boku', 'całkowite zatrzymanie moczu', 'skrzepy krwi w moczu'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – badanie ogólne moczu i posiew, dobór leczenia.' },
    specialists: [
      { slug: 'urolog', when: 'krew w moczu, nawracające infekcje, problemy z oddawaniem moczu u mężczyzn' },
      { slug: 'ginekolog', when: 'objawy z upławami lub bólem w podbrzuszu u kobiet' },
      { slug: 'nefrolog', when: 'białko w moczu, obniżone eGFR' },
    ],
    tests: ['badanie ogólne moczu', 'posiew moczu', 'USG układu moczowego'],
    doctorAsks: ['Od kiedy?', 'Jak często oddajesz mocz?', 'Czy masz gorączkę lub ból w boku?', 'Czy to się powtarza?'],
    organs: ['nerki'],
    reviewed: false,
  },

  // ---------- plecy ----------
  {
    slug: 'bol-plecow',
    name: 'Ból pleców',
    region: 'plecy',
    keywords: ['ból pleców', 'ból kręgosłupa', 'lędźwie', 'rwa kulszowa', 'krzyż'],
    intro: 'Większość bólów pleców to przeciążenie mięśni i kręgosłupa, które mija w ciągu kilku tygodni.',
    urgent: ['ból z utratą kontroli nad oddawaniem moczu lub stolca, drętwieniem krocza', 'narastające osłabienie nóg', 'nagły, rozdzierający ból pleców', 'ból w boku z gorączką'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – leczenie przeciwbólowe, zalecenia ruchu, w razie potrzeby fizjoterapia.' },
    specialists: [
      { slug: 'neurolog', when: 'ból promieniujący do nogi z drętwieniem lub osłabieniem' },
      { slug: 'ortopeda', when: 'przewlekły ból, wady postawy, po urazie' },
      { slug: 'reumatolog', when: 'ból i sztywność nasilone rano, u młodych osób' },
    ],
    tests: ['zwykle niepotrzebne na początku', 'RTG lub rezonans – gdy ból się przedłuża lub są objawy neurologiczne'],
    doctorAsks: ['Od kiedy boli?', 'Czy ból promieniuje do nogi?', 'Czy jest gorszy rano czy po wysiłku?', 'Czy był uraz?'],
    reviewed: false,
  },

  // ---------- kończyny ----------
  {
    slug: 'bol-stawow',
    name: 'Ból stawów',
    region: 'konczyny',
    keywords: ['ból stawów', 'ból kolana', 'obrzęk stawu', 'sztywność stawów', 'ból biodra'],
    intro: 'Ból jednego stawu po urazie lub przeciążeniu to inna sprawa niż obrzęk i sztywność wielu stawów naraz.',
    urgent: ['gorący, czerwony, bardzo bolesny staw z gorączką', 'zniekształcenie stawu po urazie'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – zbada staw, zleci badania krwi i RTG.' },
    specialists: [
      { slug: 'ortopeda', when: 'ból po urazie, zwyrodnienia, ból jednego stawu' },
      { slug: 'reumatolog', when: 'obrzęk i poranna sztywność wielu stawów' },
    ],
    tests: ['RTG', 'USG stawu', 'OB, CRP, kwas moczowy'],
    doctorAsks: ['Który staw i od kiedy?', 'Czy był uraz?', 'Czy rano stawy są sztywne i jak długo?', 'Czy staw jest obrzęknięty?'],
    reviewed: false,
  },
  {
    slug: 'obrzeki-nog',
    name: 'Obrzęki nóg',
    region: 'konczyny',
    keywords: ['obrzęk nóg', 'puchną nogi', 'opuchnięte kostki', 'spuchnięta noga'],
    intro: 'Obrzęki obu nóg wieczorem bywają związane z żyłami, ale mogą też wynikać z chorób serca, nerek lub leków.',
    urgent: ['nagły obrzęk, ból i zaczerwienienie jednej nogi – zwłaszcza z dusznością', 'obrzęki z dusznością w spoczynku'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – badania krwi i moczu, przegląd leków, ocena serca.' },
    specialists: [
      { slug: 'kardiolog', when: 'obrzęki z dusznością, przyrost masy ciała' },
      { slug: 'nefrolog', when: 'białko w moczu, nieprawidłowa kreatynina' },
      { slug: 'chirurg', when: 'żylaki, przewlekła niewydolność żylna' },
    ],
    tests: ['badanie moczu', 'kreatynina', 'NT-proBNP', 'USG żył'],
    doctorAsks: ['Jedna czy obie nogi?', 'Kiedy obrzęk jest największy?', 'Czy masz duszność?', 'Jakie leki przyjmujesz?'],
    organs: ['serce', 'nerki'],
    reviewed: false,
  },

  // ---------- skóra ----------
  {
    slug: 'zmiana-na-skorze',
    name: 'Znamię lub zmiana na skórze',
    region: 'skora',
    keywords: ['pieprzyk', 'znamię', 'zmiana na skórze', 'czerniak', 'brodawka'],
    intro: 'Znamię, które się zmienia – rośnie, ciemnieje, swędzi, krwawi albo ma nieregularny brzeg – trzeba pokazać lekarzowi.',
    urgent: [],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni zmianę i skieruje do dermatologa.' },
    specialists: [
      { slug: 'dermatolog', when: 'ocena znamion w dermatoskopii' },
      { slug: 'chirurg', when: 'usunięcie zmiany' },
    ],
    tests: ['dermatoskopia', 'badanie histopatologiczne po wycięciu'],
    doctorAsks: ['Od kiedy?', 'Czy zmienia się wygląd lub rozmiar?', 'Czy krwawi lub swędzi?', 'Czy w rodzinie był czerniak?'],
    reviewed: false,
  },
  {
    slug: 'wysypka-swiad',
    name: 'Wysypka, świąd',
    region: 'skora',
    keywords: ['wysypka', 'swędzi', 'świąd', 'pokrzywka', 'egzema', 'krosty'],
    intro: 'Wysypka może być reakcją alergiczną, chorobą skóry albo objawem infekcji.',
    urgent: ['wysypka z obrzękiem twarzy, warg lub języka i dusznością', 'wysypka niebladnąca pod uciskiem szklanki z gorączką', 'pęcherze i złuszczanie skóry z gorączką'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni wysypkę i zdecyduje o leczeniu.' },
    specialists: [
      { slug: 'dermatolog', when: 'przewlekła lub nawracająca wysypka' },
      { slug: 'alergolog', when: 'pokrzywka i obrzęki po jedzeniu, lekach, użądleniach' },
    ],
    tests: ['testy alergiczne', 'testy płatkowe', 'badania krwi'],
    doctorAsks: ['Od kiedy?', 'Czy po czymś się pojawiła (lek, jedzenie, kosmetyk)?', 'Czy swędzi?', 'Czy masz gorączkę?'],
    reviewed: false,
  },

  // ---------- całe ciało ----------
  {
    slug: 'przewlekle-zmeczenie',
    name: 'Przewlekłe zmęczenie',
    region: 'ogolne',
    keywords: ['zmęczenie', 'brak energii', 'osłabienie', 'ciągle zmęczony', 'senność'],
    intro: 'Długotrwałe zmęczenie ma wiele przyczyn: niedokrwistość, choroby tarczycy, cukrzycę, zaburzenia snu, depresję.',
    urgent: ['zmęczenie z dusznością, bólem w klatce lub omdleniami'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – podstawowe badania krwi zwykle wskazują dalszy kierunek.' },
    specialists: [
      { slug: 'endokrynolog', when: 'nieprawidłowe TSH lub inne hormony' },
      { slug: 'hematolog', when: 'niedokrwistość bez jasnej przyczyny' },
      { slug: 'pulmonolog', when: 'chrapanie i senność w dzień' },
      { slug: 'psychiatra', when: 'obniżony nastrój, utrata zainteresowań' },
    ],
    tests: ['morfologia', 'TSH', 'glukoza', 'ferrytyna, witamina B12', 'próby wątrobowe, kreatynina'],
    doctorAsks: ['Od kiedy?', 'Jak śpisz?', 'Czy zmieniła się waga?', 'Jak jest z nastrojem?'],
    reviewed: false,
  },
  {
    slug: 'chudniecie',
    name: 'Chudnięcie bez powodu',
    region: 'ogolne',
    keywords: ['chudnięcie', 'utrata wagi', 'spadek masy ciała', 'chudnę'],
    intro: 'Niezamierzona utrata ponad 5% masy ciała w ciągu kilku miesięcy zawsze wymaga diagnostyki.',
    urgent: [],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – szeroki pakiet badań i dalsze kierowanie w zależności od wyników.' },
    specialists: [
      { slug: 'internista', when: 'niejasna przyczyna po pierwszych badaniach' },
      { slug: 'endokrynolog', when: 'nadczynność tarczycy, cukrzyca' },
      { slug: 'gastrolog', when: 'objawy ze strony przewodu pokarmowego' },
    ],
    tests: ['morfologia, OB, CRP', 'TSH', 'glukoza', 'RTG klatki piersiowej', 'USG jamy brzusznej'],
    doctorAsks: ['Ile kilogramów i w jakim czasie?', 'Czy zmienił się apetyt?', 'Czy masz gorączkę, nocne poty?', 'Czy palisz?'],
    reviewed: false,
  },
  {
    slug: 'wysokie-cisnienie',
    name: 'Wysokie ciśnienie',
    region: 'ogolne',
    keywords: ['nadciśnienie', 'wysokie ciśnienie', 'ciśnienie tętnicze'],
    intro: 'Nadciśnienie zwykle nie boli, a uszkadza serce, mózg, nerki i oczy. Warto znać swoje wartości.',
    urgent: ['bardzo wysokie ciśnienie z bólem w klatce, dusznością, zaburzeniami mowy lub widzenia'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – potwierdzi nadciśnienie pomiarami domowymi i rozpocznie leczenie.' },
    specialists: [
      { slug: 'kardiolog', when: 'nadciśnienie trudne do kontrolowania mimo kilku leków' },
      { slug: 'nefrolog', when: 'nadciśnienie z nieprawidłowym badaniem moczu lub kreatyniną' },
    ],
    tests: ['pomiary domowe', 'Holter ciśnieniowy', 'EKG', 'kreatynina, lipidogram, glukoza, badanie moczu'],
    doctorAsks: ['Jakie wartości mierzysz w domu?', 'O jakiej porze?', 'Jakie leki przyjmujesz?', 'Czy chrapiesz w nocy?'],
    organs: ['serce', 'nerki', 'aorta'],
    reviewed: false,
  },

  // ---------- samopoczucie i sen ----------
  {
    slug: 'obnizony-nastroj',
    name: 'Obniżony nastrój, lęk',
    region: 'psychika',
    keywords: ['smutek', 'depresja', 'lęk', 'stres', 'napady paniki', 'nastrój'],
    intro: 'Smutek, lęk czy brak energii trwające tygodnie to sygnał, by poszukać pomocy – tak samo jak przy bólu fizycznym.',
    urgent: ['myśli o odebraniu sobie życia lub zrobieniu sobie krzywdy – dzwoń na 112; bezpłatne wsparcie: 800 70 2222 (Centrum Wsparcia, całodobowo) lub 116 123 (Kryzysowy Telefon Zaufania)'],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny, psycholog albo od razu psychiatra – do psychiatry i psychologa na NFZ nie trzeba skierowania.' },
    specialists: [
      { slug: 'psychiatra', when: 'objawy utrudniające codzienne życie, potrzeba leczenia' },
      { slug: 'psycholog', when: 'kryzys, stres, potrzeba rozmowy i wsparcia' },
    ],
    tests: ['zwykle bez badań; czasem TSH i morfologia, by wykluczyć inne przyczyny'],
    doctorAsks: ['Od kiedy tak się czujesz?', 'Jak śpisz i jesz?', 'Czy coś sprawia Ci jeszcze przyjemność?', 'Czy pojawiają się myśli o zrobieniu sobie krzywdy?'],
    reviewed: false,
  },
  {
    slug: 'problemy-ze-snem',
    name: 'Bezsenność',
    region: 'psychika',
    keywords: ['bezsenność', 'nie mogę spać', 'budzę się w nocy', 'sen'],
    intro: 'Bezsenność często ma związek ze stresem, nastrojem, chorobami przewlekłymi albo zaburzeniami oddychania w czasie snu.',
    urgent: [],
    firstStep: { specialist: 'lekarz-rodzinny', text: 'Lekarz rodzinny – oceni możliwe przyczyny i przejrzy przyjmowane leki.' },
    specialists: [
      { slug: 'psychiatra', when: 'bezsenność z obniżonym nastrojem lub lękiem' },
      { slug: 'pulmonolog', when: 'chrapanie, przerwy w oddychaniu, budzenie się z dusznością' },
      { slug: 'psycholog', when: 'terapia bezsenności (CBT-I)' },
    ],
    tests: ['dzienniczek snu', 'badanie snu – gdy podejrzewa się bezdech'],
    doctorAsks: ['Czy trudno zasnąć, czy budzisz się w nocy?', 'O której kładziesz się i wstajesz?', 'Ile pijesz kawy, alkoholu?', 'Czy chrapiesz?'],
    reviewed: false,
  },
];

export function getSymptom(slug: string): Symptom | undefined {
  return symptoms.find((s) => s.slug === slug);
}
