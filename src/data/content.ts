export type Lang = 'sr' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  area: string;
  year: string;
  category: string;
  coverImage: string;
  secondaryImage: string;
  summary: string;
  challenge: string;
  solution: string;
  materials: { name: string; hex: string }[];
  deliverables: string[];
}

export interface ServiceTier {
  id: 'consultation' | 'single-zone' | 'complete';
  code: string;
  badge?: string;
  title: string;
  subtitle: string;
  idealFor: string;
  duration: string;
  investmentNote: string;
  deliverables: string[];
  closingQuote: string;
  ctaLabel: string;
}

export interface PillarItem {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  swatchLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  nav: {
    portfolio: string;
    services: string;
    process: string;
    about: string;
    contact: string;
    bookCta: string;
  };
  hero: {
    folioLeft: string;
    folioCenter: string;
    folioRight: string;
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    quote: string;
    plateLabel: string;
    plateMeta: string;
    insetCaption: string;
  };
  pillars: {
    headerEyebrow: string;
    headerTitle: string;
    items: PillarItem[];
    actionLabel: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inspectLabel: string;
    modal: {
      challengeTitle: string;
      solutionTitle: string;
      paletteTitle: string;
      deliverablesTitle: string;
      similarCta: string;
      closeLabel: string;
    };
    projects: ProjectItem[];
  };
  obsidianBand: {
    topLeft: string;
    topMidLeft: string;
    topMidRight: string;
    topRight: string;
    monumentLines: [string, string, string, string];
    monumentSub: string;
    editEyebrow: string;
    editTitle: string;
    editBody: string;
    editCta: string;
    materialNote: string;
  };
  about: {
    brandLeft: string;
    brandRight: string;
    eyebrow: string;
    quoteTitle: string;
    quoteSub: string;
    bioParagraph1: string;
    bioParagraph2: string;
    signature: string;
    folioNumber: string;
    folioRole: string;
    marqueePhrases: string[];
    values: { label: string; text: string }[];
  };
  services: {
    topLeft: string;
    topRight: string;
    title: string;
    lead1: string;
    lead2: string;
    footerTag: string;
    footerSub: string;
    tiers: ServiceTier[];
    deliverablesLabel: string;
    durationLabel: string;
    idealLabel: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  reflections: {
    eyebrow: string;
    title: string;
    items: { quote: string; author: string; project: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    spaceTypes: string[];
    areaRanges: string[];
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    instagramBtn: string;
    copyConfirm: string;
    responseGuarantee: string;
    successTitle: string;
    successBody: string;
    successReset: string;
    validationError: string;
    inspirationPrefix: string;
    briefHeader: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    description: string;
    location: string;
    instagramLabel: string;
    backToTop: string;
    roleLine: string;
    copyright: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  sr: {
    nav: {
      portfolio: 'Projekti',
      services: 'Usluge',
      process: 'Proces',
      about: 'O Sanji',
      contact: 'Kontakt',
      bookCta: 'Zakaži konsultaciju',
    },
    hero: {
      folioLeft: 'OD IDEJE',
      folioCenter: 'SP DESIGN — BEOGRAD',
      folioRight: 'DO REALNOG PROSTORA',
      eyebrow: 'SANJA PETROVIĆ • DIZAJNER ENTERIJERA',
      headlineLine1: 'Tvoj prostor,',
      headlineLine2: 'osmišljen kao',
      headlineAccent: 'mirna celina.',
      subheadline:
        'Od jednog konkretnog pitanja do kompletnog idejnog rešenja enterijera. Projektujemo tople, taktilne i funkcionalne domove koji prate tvoj svakodnevni ritam.',
      primaryCta: 'Izaberi nivo podrške',
      secondaryCta: 'Pogledaj projekte',
      quote: '“Jedan koncept. Jedna priča. Prostor osmišljen kao celina.”',
      plateLabel: 'SALON DORĆOL • 78 M²',
      plateMeta: 'Travertin, topli hrast i prirodna jutarnja svetlost',
      insetCaption: 'DETALJ NIŠE • KUHINJSKI I DNEVNI MODUL',
    },
    pillars: {
      headerEyebrow: 'FILOZOFIJA PROSTORA',
      headerTitle: 'Tri stuba svakog rešenja koje izlazi iz studija.',
      actionLabel: 'Otvori koncept',
      items: [
        {
          code: '01 / CELINA',
          eyebrow: 'KONCEPT I FUNKCIJA',
          title: 'Jedan koncept, jasna logika kretanja',
          description:
            'Pre nego što izaberemo ijedan komad nameštaja, rešavamo osnovu. Prostor dobija tok, skladne proporcije i mesto za svaku naviku.',
          image: '/images/sp-oak-console.webp',
          caption: 'Dnevna zona u toplom hrastu i letvicama',
          swatchLabel: 'Alabaster & Natur Hrast',
        },
        {
          code: '02 / MATERIJALNOST',
          eyebrow: 'TAKTILNE POVRŠINE',
          title: 'Materijali koji stare dostojanstveno',
          description:
            'Prirodni travertin, brušeni kamen, lanene zavese i furnir punog drveta daju dubinu bez suvišne dekoracije i vizuelnog šuma.',
          image: '/images/bath-3.webp',
          caption: 'Monolitna tuš zona u sečenom travertinu',
          swatchLabel: 'Honed Travertin & Bronza',
        },
        {
          code: '03 / ATMOSFERA',
          eyebrow: 'SVETLO I TIŠINA',
          title: 'Scenografija svetla za svaki deo dana',
          description:
            'Indirektna LED rasveta, skriveni izvori i pažljivo kadrirana dnevna svetlost pretvaraju stan u mesto potpunog opuštanja.',
          image: '/images/sp-sculptural-lounge.webp',
          caption: 'Skulpturalni kutak za čitanje i popodnevni odmor',
          swatchLabel: 'Topli Pesak & Terakota',
        },
      ],
    },
    portfolio: {
      eyebrow: 'ODABRANI RADOVI',
      title: 'Prostori sa smislom, projektovani za stvaran život.',
      subtitle:
        'Svaki projekat je dijalog između arhitekture prostora i ljudi koji u njemu borave. Klikni na bilo koji rad da istražiš koncept, materijale i obim dokumentacije.',
      inspectLabel: 'Istraži dosije projekta',
      modal: {
        challengeTitle: 'Polazni izazov',
        solutionTitle: 'Arhitektonsko rešenje',
        paletteTitle: 'Paleta materijala',
        deliverablesTitle: 'Obim isporuke',
        similarCta: 'Želim sličan koncept za svoj prostor',
        closeLabel: 'Zatvori pregled',
      },
      projects: [
        {
          id: 'senjak-residence',
          title: 'Rezidencija Senjak',
          location: 'Beograd, Senjak',
          area: '96 m²',
          year: '2026',
          category: 'KOMPLETAN ENTERIJER',
          coverImage: '/images/sp-loft-fireplace.webp',
          secondaryImage: '/images/sp-kitchen-rattan.webp',
          summary:
            'Stan za četvoročlanu porodicu u kojem su dnevni boravak, trpezarija i kuhinja povezani u smirenu, suncem okupanu zonu bez pregrada.',
          challenge:
            'Postojeći raspored je bio podeljen na male, mračne prostorije sa nedovoljno skrivenog odlaganja i nepovezanim stilovima stolarije.',
          solution:
            'Uklanjanjem pregradnog zida otvorili smo dijagonalnu vizuru kroz ceo stan. Uvedena je monolitna kuhinja u toplom beljenom hrastu sa skrivenom rasvetom u podnožju i centralnim travertin detaljima.',
          materials: [
            { name: 'Porozni travertin', hex: '#D8C7B2' },
            { name: 'Beljeni hrast', hex: '#C6AE92' },
            { name: 'Terakota akcent', hex: '#9D705E' },
            { name: 'Tamni orah', hex: '#3D2E25' },
          ],
          deliverables: [
            'Funkcionalna organizacija i 2D dispozicija',
            'Koncept i taktilni moodboard',
            '3D model i fotorealistične vizualizacije',
            'Idejna rešenja kuhinje i plakara po meri',
            'Kompletna lista za kupovinu sa linkovima',
          ],
        },
        {
          id: 'vracar-spa-suite',
          title: 'Apartman Vračar',
          location: 'Beograd, Vračar',
          area: '68 m²',
          year: '2026',
          category: 'DIZAJN & PO MERI',
          coverImage: '/images/bath-3.webp',
          secondaryImage: '/images/bedroom-1.webp',
          summary:
            'Intiman gradski stan dizajniran kao hotelski apartman sa akcentom na spa kupatilu u kamenu i tihoj spavaćoj zoni sa zidnim lajsnama.',
          challenge:
            'Klijentkinja je želela prostor koji pruža osećaj luksuznog boutique hotela, ali bez hladnog minimalizma i sa maksimalnom praktičnošću za svakodnevnicu.',
          solution:
            'Kupatilo je obloženo velikim formatima sečenog travertina sa ugradnom nišom i toplom podnom linijom svetla, dok spavaću sobu definišu teške draperije, mat zidne bordure i visilice od opalnog stakla.',
          materials: [
            { name: 'Sivi travertin', hex: '#A9998A' },
            { name: 'Mat crni mesing', hex: '#26211E' },
            { name: 'Dimljeni kašmir', hex: '#7A7C7E' },
            { name: 'Toplo zlato 2700K', hex: '#E3B987' },
          ],
          deliverables: [
            'Projekat kupatila i pozicije instalacija',
            'Plan rasvete i elektro-izvoda',
            'Crteži kreveta i garderobera po meri',
            'Fotorealistični 3D prikazi svake prostorije',
          ],
        },
        {
          id: 'dorcol-atelier',
          title: 'Salon Dorćol',
          location: 'Beograd, Donji Dorćol',
          area: '78 m²',
          year: '2025',
          category: 'IDEJNO REŠENJE',
          coverImage: '/images/living-beige.webp',
          secondaryImage: '/images/sp-oak-console.webp',
          summary:
            'Svetli salon visokih plafona gde se meke bukle forme i travertin susreću sa komodom od prirodnog hrasta i pletenim lusterima.',
          challenge:
            'Dugačak uski boravak sa velikim balkonskim prozorom delovao je prazno i akustički hladno.',
          solution:
            'Postavljene su zavese od prirodnog lana od plafona do poda koje vizuelno umekšavaju prostor, dok ugradna tamna niša od dimljenog hrasta daje fokusnu tačku za keramiku i umetnine.',
          materials: [
            { name: 'Sirovi lan', hex: '#DFD2C3' },
            { name: 'Prirodni hrast', hex: '#C29D74' },
            { name: 'Dimljeni furnir', hex: '#322721' },
            { name: 'Krečno bela', hex: '#F4EFE8' },
          ],
          deliverables: [
            'Raspored nameštaja i zona sedenja',
            'Izbor tekstila, zavesa i tepiha',
            'Idejno rešenje ugradne biblioteke po meri',
            'Shopping preporuke i stilizacija',
          ],
        },
        {
          id: 'kosmaj-retreat',
          title: 'Kuća na Kosmaju',
          location: 'Kosmaj, Srbija',
          area: '135 m²',
          year: '2025',
          category: 'ARHITEKTURA ENTERIJERA',
          coverImage: '/images/bath-2.webp',
          secondaryImage: '/images/warm-bed-1.webp',
          summary:
            'Vikend-utočište u kojem mineralni tadelakt zidovi, mermerne niše i zlatni popodnevni odsjaji stvaraju ritam usporenog života.',
          challenge:
            'Povezati savremeni komfor sa prirodnim okruženjem bez rustičnih klišea.',
          solution:
            'Kroz ceo objekat provučena je jedinstvena paleta krečnog maltera, brušene bronze i prozirnih lanenih draperija koje filtriraju sunčevu svetlost tokom celog dana.',
          materials: [
            { name: 'Mineralni malter', hex: '#C7BFB4' },
            { name: 'Brušena bronza', hex: '#8A6348' },
            { name: 'Calacatta mermer', hex: '#E8DFD5' },
            { name: 'Lanena gaza', hex: '#EBE1D2' },
          ],
          deliverables: [
            'Kompletan projekat enterijera kuće',
            'Specifikacija zidnih tehnika i kamena',
            '3D vizualizacije dnevnog i noćnog svetla',
            'Konsultacije sa izvođačima tokom radova',
          ],
        },
      ],
    },
    obsidianBand: {
      topLeft: 'STUDIO ZA ENTERIJER',
      topMidLeft: 'OD 2019.',
      topMidRight: 'BEOGRAD & ONLINE',
      topRight: 'PROSTORI SA SMISLOM',
      monumentLines: [
        'SVETLO U PROSTORU —',
        'MIR KOJI OSTAJE',
        'KADA SE VRATA',
        'ZATVORE',
      ],
      monumentSub: 'SANJA PETROVIĆ • SP DESIGN',
      editEyebrow: 'ARHITEKTONSKI EDIT',
      editTitle: 'Dom nije izložbeni salon. Dom je osećaj.',
      editBody:
        'Dobar enterijer ne traži pažnju na silu. On te rasterećuje: ujutru kada uđeš u kuhinju, popodne kada svetlo padne na zid i uveče kada sve ima svoje tiho mesto.',
      editCta: 'Zakaži uvodni razgovor',
      materialNote: 'Prirodni kamen, kontrolisana senka i toplina drveta',
    },
    about: {
      brandLeft: 'SP DESIGN',
      brandRight: 'LIČNI STAV',
      eyebrow: 'HAJDE DA PRIČAMO O',
      quoteTitle: 'granici između posla i privatnog života.',
      quoteSub: 'Moj posao može da bude vidljiv. Moj život ne mora.',
      bioParagraph1:
        'Zovem se Sanja Petrović i verujem da najlepši prostori nastaju onda kada poštujemo meru — i u estetici, i u načinu na koji živimo. U SP Design studiju svaki projekat počinje slušanjem tvojih realnih potreba, navika i budžeta, bez nametanja prolaznih trendova.',
      bioParagraph2:
        'Bilo da ti je potreban jasan odgovor na jednu konkretnu dilemu pre kupovine, ili kompletno idejno rešenje celog stana od nultog nacrta do poslednje lampe — dobijaš smireno vođstvo, precizne 3D vizualizacije i konkretne korake za realizaciju.',
      signature: 'Sanja Petrović',
      folioNumber: '01 / 08',
      folioRole: 'SANJA • ENTERIJER',
      marqueePhrases: [
        'JEDAN KONCEPT',
        'JEDNA PRIČA',
        'PROSTORI SA SMISLOM',
        'OD IDEJE DO REALNOG PROSTORA',
      ],
      values: [
        {
          label: 'Bez lutanja u salonima',
          text: 'Svaka boja, pločica i komad nameštaja unapred su provereni u 3D prostoru i budžetu.',
        },
        {
          label: 'Projektovano za izvođenje',
          text: 'Stolari i majstori dobijaju jasna idejna rešenja bez improvizacije na terenu.',
        },
        {
          label: 'Podrška po tvojoj meri',
          text: 'Ne moraš odmah da ugovoriš ceo stan — krećemo od nivoa koji ti je sada potreban.',
        },
      ],
    },
    services: {
      topLeft: 'OD IDEJE',
      topRight: 'DO REALNOG PROSTORA',
      title: 'KAKO MOŽEMO DA RADIMO ZAJEDNO',
      lead1: 'Od jednog konkretnog pitanja do kompletnog idejnog rešenja enterijera.',
      lead2: 'Izaberi nivo podrške koji je potreban tvom prostoru.',
      footerTag: 'SP DESIGN',
      footerSub: 'PROSTORI SA SMISLOM',
      deliverablesLabel: 'Šta paket uključuje',
      durationLabel: 'Okvirni rok',
      idealLabel: 'Idealno za',
      tiers: [
        {
          id: 'consultation',
          code: 'NIVO 01',
          title: 'Fokus Konsultacija 1:1',
          subtitle:
            'Kada imaš jedno konkretno pitanje ili prelomnu dilemu i želiš stručno rešenje pre nego što doneseš odluku ili kupiš nameštaj.',
          idealFor: 'Dileme oko rasporeda, izbora boja, rasvete ili provere stana pre kupovine.',
          duration: '90 min + pisani rezime (48h)',
          investmentNote: 'Brz, jasan pravac bez dugoročne obaveze',
          deliverables: [
            'analiza tvog nacrta ili fotografija prostora',
            'konkretne smernice za raspored i funkcionalnost',
            'predlog palete boja, materijala i rasvete',
            'pisani sažetak sa jasnim koracima za dalji rad',
          ],
          closingQuote: 'Jedan razgovor koji štedi mesece lutanja i pogrešnih kupovina.',
          ctaLabel: 'Izaberi Fokus Konsultaciju',
        },
        {
          id: 'single-zone',
          code: 'NIVO 02',
          title: 'Idejno Rešenje Jedne Zone',
          subtitle:
            'Za jednu prostoriju — kuhinju, dnevni boravak, kupatilo ili spavaću sobu — kojoj želiš da damo karakter, funkciju i sklad.',
          idealFor: 'Renoviranje pojedinačne prostorije ili opremanje ključne zone doma.',
          duration: '2 – 3 nedelje',
          investmentNote: 'Kompletan projekat jedne celine',
          deliverables: [
            'funkcionalna organizacija i optimalan raspored',
            'koncept i vizuelni moodboard prostorije',
            'paleta boja, materijala i pozicija rasvete',
            '3D model i fotorealistične vizualizacije',
            'shopping preporuke sa konkretnim artiklima',
          ],
          closingQuote: 'Jasna slika buduće prostorije pre prvog radnog dana majstora.',
          ctaLabel: 'Izaberi Rešenje Jedne Zone',
        },
        {
          id: 'complete',
          code: 'NIVO 03',
          badge: 'NAJTRAŽENIJE',
          title: 'Dizajn Enterijera — Kompletan Dom',
          subtitle:
            'Za više prostorija ili kompletan dom koji želiš da osmislimo kao jednu povezanu celinu.',
          idealFor: 'Nove stanove, kompletna renoviranja i kuće od 45 m² do 200+ m².',
          duration: '4 – 7 nedelja',
          investmentNote: 'Individualna ponuda prema kvadraturi',
          deliverables: [
            'funkcionalna organizacija i raspored',
            'koncept i moodboard',
            'boje, materijali i rasveta',
            '3D model i fotorealistične vizualizacije',
            'idejna rešenja nameštaja po meri',
            'shopping preporuke',
          ],
          closingQuote: 'Jedan koncept. Jedna priča. Prostor osmišljen kao celina.',
          ctaLabel: 'Izaberi Kompletan Dizajn',
        },
      ],
    },
    process: {
      eyebrow: 'TRANSPARENTAN TOK RADA',
      title: 'Kako od praznih zidova stižemo do realnog prostora.',
      subtitle: 'Bez skrivenih koraka i suvišne terminologije — u svakom trenutku znaš šta sledi.',
      steps: [
        {
          number: '01',
          title: 'Uvodni razgovor i brief',
          detail:
            'Kroz kratak upitnik i razgovor definišemo tvoje navike, prioritete, željeni osećaj prostora i realan okvir budžeta.',
          outcome: 'Jasan plan saradnje i tačan rok isporuke.',
        },
        {
          number: '02',
          title: 'Funkcionalni raspored i koncept',
          detail:
            'Pre estetike rešavamo ergonomiju i protok kroz prostor, a zatim gradimo moodboard sa pravim tonovima i teksturama.',
          outcome: 'Odobrena osnova i vizuelni identitet doma.',
        },
        {
          number: '03',
          title: '3D vizualizacije i nameštaj po meri',
          detail:
            'Vidimo kako dnevno i večernje svetlo padaju na svaki zid. Svaki element kuhinje i plakara razrađuje se po tačnim merama.',
          outcome: 'Fotorealistični prikazi bez prostora za nagađanje.',
        },
        {
          number: '04',
          title: 'Shopping lista i spremnost za majstore',
          detail:
            'Dobijaš objedinjenu specifikaciju materijala, rasvete i komadnog nameštaja kako bi realizacija tekla mirno i bez stresa.',
          outcome: 'Prostor koji izgleda identično projektu — i bolje uživo.',
        },
      ],
    },
    reflections: {
      eyebrow: 'UTISCI KLIJENATA',
      title: 'Šta ostaje kada se projekat završi.',
      items: [
        {
          quote:
            'Najviše nam je značilo što nismo morali da objašnjavamo šta je moderno, već kako mi zapravo živimo. Svaki centimetar kuhinje i plakara danas ima smisla.',
          author: 'Milica & Marko V.',
          project: 'Kompletan enterijer stana 84 m², Vračar',
        },
        {
          quote:
            'Jedna fokus konsultacija pre rušenja zidova uštedela nam je pogrešne instalacije i potpuno promenila osećaj svetlosti u dnevnoj sobi.',
          author: 'Jelena T.',
          project: 'Fokus konsultacija & Idejno rešenje zone, Novi Beograd',
        },
      ],
    },
    faq: {
      eyebrow: 'ČESTA PITANJA',
      title: 'Sve što želiš da znaš pre prvog koraka.',
      items: [
        {
          question: 'Da li radite samo u Beogradu ili i na daljinu?',
          answer:
            'Radimo uživo u Beogradu i okolini, kao i potpuno uspešno online za sve gradove u Srbiji, regionu i inostranstvu. Uz precizne mere ili nacrt investitora, proces 3D projektovanja i specifikacija funkcioniše besprekorno na daljinu.',
        },
        {
          question: 'Kada je najbolji trenutak da se javim?',
          answer:
            'Idealno je dok je stan još u fazi gradnje ili pre početka grubih radova, jer tada najlakše prilagođavamo pozicije zidova, rasvete i utičnica. Ipak, veoma često radimo i transformacije postojećih, useljenih prostora.',
        },
        {
          question: 'Šta tačno znači "shopping preporuke" u okviru paketa?',
          answer:
            'Umesto neodređenih predloga sa interneta, dobijaš konkretne predloge komada nameštaja, rasvete, pločica i tekstila dostupnih u domaćim i evropskim salonima, usklađene sa tvojim budžetom.',
        },
        {
          question: 'Mogu li prvo da zakažem samo konsultaciju za jednu dilemu?',
          answer:
            'Naravno. Upravo zato postoji Nivo 01 — Fokus Konsultacija. Mnogi klijenti krenu od jednog konkretnog pitanja i na osnovu tog razgovora odluče da li nastavljamo sa idejnim rešenjem celog prostora.',
        },
      ],
    },
    booking: {
      eyebrow: 'ZAPOČNIMO RAZGOVOR',
      title: 'Ispričaj mi ukratko o svom prostoru.',
      subtitle:
        'Izaberi nivo podrške, tip prostora i ostavi kontakt. Javiću ti se lično sa prvim predlogom termina za naš uvodni razgovor.',
      step1Label: '1. Izaberi nivo podrške',
      step2Label: '2. Tip i kvadratura prostora',
      step3Label: '3. Tvoji kontakt podaci',
      spaceTypes: ['Stan', 'Kuća', 'Jedna prostorija', 'Poslovni / Atelier'],
      areaRanges: ['do 45 m²', '45 – 85 m²', '85 – 130 m²', '130+ m²'],
      nameLabel: 'Ime i prezime',
      namePlaceholder: 'Npr. Ana Kovačević',
      contactLabel: 'Email ili broj telefona',
      contactPlaceholder: 'ana@primer.rs ili +381 6...',
      notesLabel: 'Kratko o prostoru i rokovima (opciono)',
      notesPlaceholder: 'Npr. Novogradnja na Vračaru, useljenje na jesen, voleli bismo tople prirodne materijale...',
      submitBtn: 'Pošalji upit za konsultaciju',
      instagramBtn: 'Pošalji direktno na Instagram @sanja.spdesign',
      copyConfirm: 'Sažetak upita je kopiran — nalepi ga direktno u DM na Instagramu!',
      responseGuarantee: 'Lični odgovor studija u roku od 24h radnim danom.',
      successTitle: 'Hvala ti — tvoj upit je zabeležen.',
      successBody:
        'Hvala na poverenju! Sažetak tvog prostora je spreman. Ukoliko želiš instant komunikaciju, možeš odmah otvoriti naš Instagram profil ispod i poslati poruku jednim klikom.',
      successReset: 'Izmeni ili pošalji novi upit',
      validationError: 'Molimo unesi ime i email ili broj telefona kako bismo mogli da ti se javimo.',
      inspirationPrefix: 'Inspiracija projektom',
      briefHeader: 'SP DESIGN UPIT',
    },
    footer: {
      tagline: 'PROSTORI SA SMISLOM',
      navTitle: 'Navigacija',
      description: 'Studio za dizajn enterijera Sanje Petrović. Od jednog konkretnog pitanja do kompletnog doma.',
      location: 'Beograd, Srbija • Online saradnja širom Evrope',
      instagramLabel: 'Instagram @sanja.spdesign',
      backToTop: 'Nazad na vrh',
      roleLine: 'Sanja Petrović — Dizajner enterijera',
      copyright: '© 2026 SP DESIGN — Sanja Petrović. Sva prava zadržana.',
    },
  },
  en: {
    nav: {
      portfolio: 'Projects',
      services: 'Services',
      process: 'Process',
      about: 'About Sanja',
      contact: 'Contact',
      bookCta: 'Book Consultation',
    },
    hero: {
      folioLeft: 'FROM IDEA',
      folioCenter: 'SP DESIGN — BELGRADE',
      folioRight: 'TO REAL SPACE',
      eyebrow: 'SANJA PETROVIĆ • INTERIOR DESIGNER',
      headlineLine1: 'Your space,',
      headlineLine2: 'composed as one',
      headlineAccent: 'calm whole.',
      subheadline:
        'From one specific spatial question to a complete interior design concept. We craft warm, tactile, deeply livable homes shaped around your daily rhythm.',
      primaryCta: 'Choose Support Level',
      secondaryCta: 'Explore Projects',
      quote: '“One concept. One story. A space designed as a cohesive whole.”',
      plateLabel: 'DORĆOL SALON • 78 M²',
      plateMeta: 'Honed travertine, warm bleached oak & morning light',
      insetCaption: 'JOINERY DETAIL • SMOKED OAK & CERAMICS',
    },
    pillars: {
      headerEyebrow: 'DESIGN PHILOSOPHY',
      headerTitle: 'Three quiet pillars behind every studio project.',
      actionLabel: 'View concept',
      items: [
        {
          code: '01 / COHESION',
          eyebrow: 'CONCEPT & FLOW',
          title: 'One unified concept, effortless movement',
          description:
            'Before selecting a single piece of furniture, we solve the floor plan. Every room gains intuitive circulation, balanced proportions, and purposeful storage.',
          image: '/images/sp-oak-console.webp',
          caption: 'Sunlit salon in warm oak joinery and slatted paneling',
          swatchLabel: 'Alabaster & Natural Oak',
        },
        {
          code: '02 / MATERIALITY',
          eyebrow: 'TACTILE SURFACES',
          title: 'Materials chosen to age with grace',
          description:
            'Raw travertine limestone, brushed stone, woven linen drapery, and architectural wood veneer bring lasting depth without visual clutter.',
          image: '/images/bath-3.webp',
          caption: 'Monolithic vein-cut travertine walk-in sanctuary',
          swatchLabel: 'Honed Travertine & Bronze',
        },
        {
          code: '03 / ATMOSPHERE',
          eyebrow: 'LIGHT & STILLNESS',
          title: 'Layered lighting for every hour of the day',
          description:
            'Concealed architectural LED coves, warm 2700K accents, and softly filtered daylight transform rooms into restful sanctuaries.',
          image: '/images/sp-sculptural-lounge.webp',
          caption: 'Sculptural reading corner in curved form and terracotta art',
          swatchLabel: 'Warm Sand & Terracotta',
        },
      ],
    },
    portfolio: {
      eyebrow: 'SELECTED INTERIORS',
      title: 'Spaces with meaning, tailored for real living.',
      subtitle:
        'Each commission is an intimate dialogue between architecture and the people within it. Select any project to inspect the spatial brief, materials, and scope.',
      inspectLabel: 'Inspect project dossier',
      modal: {
        challengeTitle: 'Initial Challenge',
        solutionTitle: 'Spatial Solution',
        paletteTitle: 'Material Palette',
        deliverablesTitle: 'Studio Deliverables',
        similarCta: 'Request a similar approach for my space',
        closeLabel: 'Close dossier',
      },
      projects: [
        {
          id: 'senjak-residence',
          title: 'Senjak Residence',
          location: 'Belgrade, Senjak',
          area: '96 m²',
          year: '2026',
          category: 'FULL INTERIOR',
          coverImage: '/images/sp-loft-fireplace.webp',
          secondaryImage: '/images/sp-kitchen-rattan.webp',
          summary:
            'A sunlit family residence uniting living, dining, and custom oak kitchen zones into one serene, uninterrupted architectural narrative.',
          challenge:
            'The original floor plan felt fragmented into dim corridors with inadequate concealed storage and disconnected finishes.',
          solution:
            'Removing a central partition unlocked an airy diagonal sightline across the residence, anchored by flat-panel bleached oak cabinetry, recessed plinth lighting, and travertine focal pieces.',
          materials: [
            { name: 'Porous Travertine', hex: '#D8C7B2' },
            { name: 'Bleached Oak', hex: '#C6AE92' },
            { name: 'Terracotta Clay', hex: '#9D705E' },
            { name: 'Smoked Walnut', hex: '#3D2E25' },
          ],
          deliverables: [
            'Functional space planning & 2D layout',
            'Conceptual direction & tactile moodboard',
            '3D modeling & photorealistic visualizations',
            'Custom kitchen & built-in joinery drawings',
            'Curated shopping recommendations',
          ],
        },
        {
          id: 'vracar-spa-suite',
          title: 'Vračar Apartment',
          location: 'Belgrade, Vračar',
          area: '68 m²',
          year: '2026',
          category: 'INTERIOR & BESPOKE',
          coverImage: '/images/bath-3.webp',
          secondaryImage: '/images/bedroom-1.webp',
          summary:
            'An intimate city sanctuary evoking calm boutique-hotel composure through monolithic stone bathing rituals and tailored bedroom moldings.',
          challenge:
            'Create an understated, hotel-grade sense of retreat within a compact urban footprint without sacrificing everyday practicality.',
          solution:
            'Floor-to-ceiling vein-cut travertine slabs with an illuminated shower ledge pair seamlessly with heavy tailored drapery, muted slate moldings, and opal glass pendants.',
          materials: [
            { name: 'Silver Travertine', hex: '#A9998A' },
            { name: 'Matte Black Brass', hex: '#26211E' },
            { name: 'Muted Cashmere', hex: '#7A7C7E' },
            { name: 'Warm Glow 2700K', hex: '#E3B987' },
          ],
          deliverables: [
            'Bathroom architecture & plumbing layout',
            'Complete lighting & electrical plan',
            'Bespoke bed & wardrobe conceptual drawings',
            'Photorealistic 3D views of every room',
          ],
        },
        {
          id: 'dorcol-atelier',
          title: 'Dorćol Salon',
          location: 'Belgrade, Lower Dorćol',
          area: '78 m²',
          year: '2025',
          category: 'CONCEPT DESIGN',
          coverImage: '/images/living-beige.webp',
          secondaryImage: '/images/sp-oak-console.webp',
          summary:
            'High-ceilinged urban living where sculptural travertine and cream boucle meet custom oak joinery, vertical paneling, and woven pendants.',
          challenge:
            'An elongated narrow salon with tall balcony doors felt acoustically hollow and lacked an organizing focal wall.',
          solution:
            'Ceiling-mounted sand linen curtains soften proportions and acoustics, while a smoked-oak recessed niche creates warm gallery framing for handmade ceramics.',
          materials: [
            { name: 'Raw Linen', hex: '#DFD2C3' },
            { name: 'Natural Oak', hex: '#C29D74' },
            { name: 'Smoked Veneer', hex: '#322721' },
            { name: 'Lime White', hex: '#F4EFE8' },
          ],
          deliverables: [
            'Furniture zoning & seating flow',
            'Textiles, drapery & rug curation',
            'Bespoke media wall & recessed niche concept',
            'Direct sourcing & shopping list',
          ],
        },
        {
          id: 'kosmaj-retreat',
          title: 'Kosmaj Villa Retreat',
          location: 'Kosmaj, Serbia',
          area: '135 m²',
          year: '2025',
          category: 'INTERIOR ARCHITECTURE',
          coverImage: '/images/bath-2.webp',
          secondaryImage: '/images/warm-bed-1.webp',
          summary:
            'A countryside sanctuary shaped by mineral lime plaster, marble niches, brushed bronze fixtures, and soft afternoon sunbeams through sheer linen.',
          challenge:
            'Deliver refined architectural serenity connected to the surrounding hills while steering clear of rustic clichés.',
          solution:
            'A continuous palette of tactile limewash, honed stone, and sheer organic linen curtains allows daylight to gently shift the mood from sunrise to dusk.',
          materials: [
            { name: 'Mineral Plaster', hex: '#C7BFB4' },
            { name: 'Brushed Bronze', hex: '#8A6348' },
            { name: 'Calacatta Vein', hex: '#E8DFD5' },
            { name: 'Sheer Gauze Linen', hex: '#EBE1D2' },
          ],
          deliverables: [
            'Full residential interior concept',
            'Wall finish & natural stone specification',
            'Day & evening lighting 3D renders',
            'On-site & remote contractor consultations',
          ],
        },
      ],
    },
    obsidianBand: {
      topLeft: 'INTERIOR STUDIO',
      topMidLeft: 'EST. 2019',
      topMidRight: 'BELGRADE & REMOTE',
      topRight: 'SPACES WITH MEANING',
      monumentLines: [
        'THE LIGHT WITHIN',
        'A SPACE — THE CALM',
        'THAT STAYS AFTER',
        'SUNSET',
      ],
      monumentSub: 'SANJA PETROVIĆ • SP DESIGN',
      editEyebrow: 'THE STUDIO EDIT',
      editTitle: 'A home is not a showroom. A home is how you feel inside it.',
      editBody:
        'True luxury never shouts for attention. It quietly supports your morning coffee, softens afternoon light across stone walls, and gives every evening a sense of grounded calm.',
      editCta: 'Schedule an intro call',
      materialNote: 'Natural stone, sculpted shadow & warm timber',
    },
    about: {
      brandLeft: 'SP DESIGN',
      brandRight: 'PERSONAL NOTE',
      eyebrow: 'LET US TALK ABOUT',
      quoteTitle: 'the boundary between work and private life.',
      quoteSub: 'My work can be visible. My life does not have to be.',
      bioParagraph1:
        'I am Sanja Petrović, and I believe the finest interiors emerge when we honor restraint — both in visual form and in how we choose to live. At SP Design, every project begins by listening carefully to your real routines, priorities, and budget rather than chasing fleeting trends.',
      bioParagraph2:
        'Whether you need clarity on one specific dilemma before making a purchase, or a complete interior concept from floor plan to final custom joinery — you receive calm guidance, photorealistic 3D clarity, and an actionable path to execution.',
      signature: 'Sanja Petrović',
      folioNumber: '01 / 08',
      folioRole: 'SANJA • INTERIORS',
      marqueePhrases: [
        'ONE CONCEPT',
        'ONE STORY',
        'SPACES WITH MEANING',
        'FROM IDEA TO REAL SPACE',
      ],
      values: [
        {
          label: 'Zero showroom guesswork',
          text: 'Every tone, tile, and silhouette is tested in 3D space and aligned with your budget upfront.',
        },
        {
          label: 'Designed to be built',
          text: 'Carpenters and contractors receive clear conceptual joinery drawings with zero guesswork.',
        },
        {
          label: 'Support at your pace',
          text: 'You do not have to commit to an entire home on day one — start with the exact level you need.',
        },
      ],
    },
    services: {
      topLeft: 'FROM IDEA',
      topRight: 'TO REAL SPACE',
      title: 'HOW WE CAN WORK TOGETHER',
      lead1: 'From a single focused question to a complete interior design concept.',
      lead2: 'Choose the level of support your space truly needs.',
      footerTag: 'SP DESIGN',
      footerSub: 'PROSTORI SA SMISLOM',
      deliverablesLabel: 'Included deliverables',
      durationLabel: 'Typical timeline',
      idealLabel: 'Ideal for',
      tiers: [
        {
          id: 'consultation',
          code: 'TIER 01',
          title: '1:1 Focus Consultation',
          subtitle:
            'When you have one concrete spatial question or pivotal dilemma and want expert clarity before committing to purchases or renovations.',
          idealFor: 'Layout dilemmas, color & lighting direction, or evaluating an apartment before buying.',
          duration: '90 min + written summary (48h)',
          investmentNote: 'Fast expert direction, zero long-term commitment',
          deliverables: [
            'review of your floor plan or current room photos',
            'concrete layout & functional flow adjustments',
            'curated direction for colors, materials & lighting',
            'written action summary with clear next steps',
          ],
          closingQuote: 'One focused conversation that prevents months of costly trial and error.',
          ctaLabel: 'Select Focus Consultation',
        },
        {
          id: 'single-zone',
          code: 'TIER 02',
          title: 'Single-Zone Concept Design',
          subtitle:
            'Dedicated to one room — kitchen, living area, bedroom, or bathroom — ready to gain harmony, flow, and refined materiality.',
          idealFor: 'Single-room renovations or elevating the centerpiece zone of your home.',
          duration: '2 – 3 weeks',
          investmentNote: 'Complete concept package for one room',
          deliverables: [
            'functional space planning & ergonomic layout',
            'editorial concept & material moodboard',
            'color palette, finishes & lighting placement',
            '3D model & photorealistic visualizations',
            'curated shopping list with direct links',
          ],
          closingQuote: 'See the exact harmony of your room before the first craftsman arrives.',
          ctaLabel: 'Select Single-Zone Design',
        },
        {
          id: 'complete',
          code: 'TIER 03',
          badge: 'MOST POPULAR',
          title: 'Complete Interior Design',
          subtitle:
            'For multiple rooms or an entire home envisioned and executed as one cohesive, deeply intentional whole.',
          idealFor: 'New builds, full apartment renovations, and residences from 45 m² to 200+ m².',
          duration: '4 – 7 weeks',
          investmentNote: 'Tailored proposal based on square footage',
          deliverables: [
            'functional organization & space layout',
            'unified concept & tactile moodboard',
            'colors, materials & lighting architecture',
            '3D model & photorealistic visualizations',
            'bespoke custom furniture design concepts',
            'curated shopping recommendations',
          ],
          closingQuote: 'One concept. One story. A space designed as a cohesive whole.',
          ctaLabel: 'Select Complete Interior',
        },
      ],
    },
    process: {
      eyebrow: 'TRANSPARENT WORKFLOW',
      title: 'How empty walls become a calm, lived-in home.',
      subtitle: 'No hidden stages or unnecessary jargon — you always know what happens next.',
      steps: [
        {
          number: '01',
          title: 'Discovery Call & Brief',
          detail:
            'Through a concise questionnaire and conversation, we map your routines, aesthetic taste, priorities, and target budget.',
          outcome: 'Clear project roadmap and confirmed timeline.',
        },
        {
          number: '02',
          title: 'Layout & Tactile Concept',
          detail:
            'Before aesthetics, we lock in ergonomics and natural flow, then craft a cohesive moodboard of real tones and textures.',
          outcome: 'Approved floor plan and unmistakable visual direction.',
        },
        {
          number: '03',
          title: '3D Visuals & Bespoke Joinery',
          detail:
            'We test how morning and evening light interact with every wall while detailing kitchens, storage, and custom millwork.',
          outcome: 'Photorealistic clarity with zero guesswork.',
        },
        {
          number: '04',
          title: 'Shopping Guide & Build Readiness',
          detail:
            'You receive a consolidated specification of finishes, lighting, and furnishings so implementation unfolds smoothly.',
          outcome: 'A finished home that feels even better in person.',
        },
      ],
    },
    reflections: {
      eyebrow: 'CLIENT REFLECTIONS',
      title: 'What remains when the project concludes.',
      items: [
        {
          quote:
            'What mattered most was that Sanja never asked us to chase trends — she listened to how we actually live. Every centimeter of our kitchen and storage feels effortless.',
          author: 'Milica & Marko V.',
          project: 'Complete Apartment Design 84 m², Vračar',
        },
        {
          quote:
            'A single focus consultation before demolition saved us from costly wiring mistakes and completely transformed how natural light fills our living area.',
          author: 'Jelena T.',
          project: '1:1 Focus Consultation & Zone Concept, New Belgrade',
        },
      ],
    },
    faq: {
      eyebrow: 'FREQUENT QUESTIONS',
      title: 'Everything to clarify before taking the first step.',
      items: [
        {
          question: 'Do you work exclusively in Belgrade or also remotely?',
          answer:
            'We take on in-person projects across Belgrade and surrounding areas, and collaborate smoothly online across Serbia, the Balkans, and Europe using architectural drawings and precise site measurements.',
        },
        {
          question: 'When is the ideal time to reach out?',
          answer:
            'Ideally while your property is still under construction or prior to rough electrical and plumbing work, when layout adjustments are easiest. However, we frequently transform existing, furnished homes as well.',
        },
        {
          question: 'What is included in the "shopping recommendations"?',
          answer:
            'Rather than vague inspiration, you receive curated links and specifications for furniture, lighting, tiles, and textiles available from trusted local and European suppliers within your budget.',
        },
        {
          question: 'Can we start with just one consultation first?',
          answer:
            'Yes — that is precisely why Tier 01 (1:1 Focus Consultation) exists. Many clients start with one pressing spatial question and then decide whether to expand into full concept design.',
        },
      ],
    },
    booking: {
      eyebrow: 'START THE CONVERSATION',
      title: 'Tell me briefly about your space.',
      subtitle:
        'Select your support tier, property type, and contact info. I will reply personally with available times for our introductory conversation.',
      step1Label: '1. Select support tier',
      step2Label: '2. Property type & scale',
      step3Label: '3. Your contact details',
      spaceTypes: ['Apartment', 'House', 'Single Room', 'Studio / Office'],
      areaRanges: ['up to 45 m²', '45 – 85 m²', '85 – 130 m²', '130+ m²'],
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Ana Kovačević',
      contactLabel: 'Email or phone number',
      contactPlaceholder: 'ana@example.com or +381 6...',
      notesLabel: 'Brief note about your space & timeline (optional)',
      notesPlaceholder: 'e.g. New apartment in Vračar, moving in autumn, warm natural materials...',
      submitBtn: 'Send Consultation Request',
      instagramBtn: 'Message directly on Instagram @sanja.spdesign',
      copyConfirm: 'Your project brief is copied — paste it directly in our Instagram DM!',
      responseGuarantee: 'Personal studio reply within 24 business hours.',
      successTitle: 'Thank you — your brief is ready.',
      successBody:
        'Thank you for reaching out! Your tailored brief has been recorded. For immediate messaging, tap the Instagram link below to drop your brief directly in our DM.',
      successReset: 'Edit or send another inquiry',
      validationError: 'Please enter your name and an email or phone number so we can reply.',
      inspirationPrefix: 'Inspired by project',
      briefHeader: 'SP DESIGN INQUIRY',
    },
    footer: {
      tagline: 'PROSTORI SA SMISLOM',
      navTitle: 'Navigation',
      description: 'Interior design studio by Sanja Petrović. From one concrete question to a complete home.',
      location: 'Belgrade, Serbia • Online collaboration across Europe',
      instagramLabel: 'Instagram @sanja.spdesign',
      backToTop: 'Back to top',
      roleLine: 'Sanja Petrović — Interior Designer',
      copyright: '© 2026 SP DESIGN — Sanja Petrović. All rights reserved.',
    },
  },
};
