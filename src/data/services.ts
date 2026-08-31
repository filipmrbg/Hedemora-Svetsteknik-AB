export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  heroText: string;
  detailedDescription: string;
  heroImage: string;
  image: string;
  href: string;
  tag?: string;
  badge?: string;
  highlights?: string[];
  sections?: Array<{
    heading?: string;
    text?: string;
    image?: string;
    bullets?: string[];
    subsections?: Array<{
      subheading: string;
      text: string;
    }>;
  }>;
  faq?: FAQItem[];
  iconName?: string;
  features?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export const services: ServiceItem[] = [
  {
    slug: 'industrisvetsning',
    title: 'Industrisvetsning',
    shortDescription: 'Kvalificerad TIG-, MIG/MAG- och MMA-svetsning i stål, rostfritt och aluminium för industrins höga krav på hållfasthet och finish.',
    heroText: 'Certifierad industrisvetsning och montage i Hedemora, Dalarna och Bergslagen.',
    detailedDescription: `Hedemora Svetsteknik AB erbjuder kvalificerade svetsarbeten för verkstadsindustri, tillverkande företag och processanläggningar. Vi behärskar TIG, MIG/MAG och manuell metallbågsvetsning (MMA) i såväl olegerat konstruktionsstål som rostfritt och aluminium.

Vi utför allt från tillverkning av rörsystem och tryckbärande anordningar till maskinreparationer, stålmontage och skräddarsydda industridetaljer med fullständig spårbarhet och precision.`,
    heroImage: '/service-industrisvetsning.webp',
    image: '/service-industrisvetsning.webp',
    href: '/tjanster#industrisvetsning',
    tag: 'Industrisvetsning',
    badge: 'Licensierat hantverk',
    highlights: [
      'Licenssvetsning enligt SS-EN ISO 9606',
      'Rör- och tryckkärlssvetsning i stål och rostfritt',
      'Stålkonstruktioner, fixturer och industrimontage',
      'Akuta reparationsarbeten och underhållssvetsning',
    ],
    faq: [
      {
        question: 'Vilka svetsmetoder behärskar ni?',
        answer: 'Vi utför TIG-svetsning (141), MIG/MAG-svetsning (131/135/136) och MMA-svetsning (111) i stål, rostfritt och aluminium.',
      },
      {
        question: 'Kan ni utföra svetsarbeten på plats hos oss?',
        answer: 'Ja, vi utför både verkstadsarbeten i Hedemora och mobila svetsuppdrag på plats hos industrikunder i hela Dalarna och Mellansverige.',
      },
    ],
  },
  {
    slug: 'jarnvagssvetsning',
    title: 'Järnvägssvetsning',
    shortDescription: 'Specialiserad svetskompetens inom järnväg, spårväxlar, rälsskarvning och underhåll av rullande materiel och spåranläggningar.',
    heroText: 'Säker och certifierad järnvägssvetsning för järnvägsnät och industrispår.',
    detailedDescription: `Järnvägsmiljön ställer extrema krav på säkerhet, bärighet och exakt utförande. Hedemora Svetsteknik AB besitter dokumenterad svetskompetens inom järnväg och spårbundna anläggningar.

Vi utför spår- och rälssvetsning, påläggssvetsning av slitna spårkors och växlar samt svetsning av bärande stålkomponenter och montagestrukturer längs banan. Arbetet sker alltid med högsta säkerhetsfokus och enligt gällande järnvägsstandarder.`,
    heroImage: '/service-jarnvagssvetsning.webp',
    image: '/service-jarnvagssvetsning.webp',
    href: '/tjanster#jarnvagssvetsning',
    tag: 'Järnväg & Spår',
    badge: 'Järnvägskompetens',
    highlights: [
      'Spår- och rälssvetsning samt rälsskarvning',
      'Påläggssvetsning och underhåll av spårväxlar',
      'Svetsning av tåg- och järnvägsrelaterade konstruktioner',
      'Bantekniska montage och spårunderhåll',
    ],
    faq: [
      {
        question: 'Utför ni arbeten på både Trafikverkets spår och industrispår?',
        answer: 'Ja, vi arbetar med både allmänna järnvägsanläggningar och privata industrispår samt hamnspår.',
      },
      {
        question: 'Hur säkerställs kvaliteten vid spårsvetsning?',
        answer: 'Samtliga moment följer strikta kvalitetskrav med noggrann förvärmning, rätt tillsatsmaterial och efterföljande kontroller och mätningar.',
      },
    ],
  },
  {
    slug: 'kvalitetssakring',
    title: 'Kvalitetssäkring & Svetsansvar',
    shortDescription: 'Konsulttjänster inom kvalitetssäkringssystem ISO 3834-2 & EN 1090 EXC3 och EXC4 samt svetsansvar och processoptimering.',
    heroText: 'Expertis inom svetskoordinering, ISO 3834-2 och EN 1090 för tillverkande företag.',
    detailedDescription: `Kvalitetssäkring är avgörande för att uppfylla myndighetskrav, CE-märkning och kundspecifikationer. Vi erbjuder rådgivning och konsulttjänster för att bygga upp och certifiera ledningssystem enligt SS-EN ISO 3834-2 samt SS-EN 1090-2 (utförandeklass EXC3 och EXC4).

Vi kan även gå in som extern svetsansvarig (IWS/EWS), upprätta svetsprocedurer (WPS), kvalificera svetsprocedurer (WPQR) samt optimera svetsprocesser för maximal effektivitet och minimerat efterarbete.`,
    heroImage: '/service-kvalitetssakring.webp',
    image: '/service-kvalitetssakring.webp',
    href: '/tjanster#kvalitetssakring',
    tag: 'Kvalitetssäkring',
    badge: 'ISO 3834 & EN 1090',
    highlights: [
      'Stöd och revisioner för ISO 3834-2 och EN 1090 EXC3/EXC4',
      'Extern svetsansvarig (Svetskoordinator / IWS)',
      'Upprättande och kvalificering av WPS och WPQR',
      'Processoptimering, svetsanalys och kostnadseffektivisering',
    ],
    faq: [
      {
        question: 'Vad innebär utförandeklass EXC3 och EXC4 i EN 1090?',
        answer: 'EXC3 och EXC4 är de högsta kraven för bärande stålkonstruktioner där brott kan få allvarliga konsekvenser, exempelvis broar, järnvägskonstruktioner och dynamiskt belastade strukturer.',
      },
      {
        question: 'Kan ni hjälpa oss att ta fram godkända WPS:er?',
        answer: 'Ja, vi bistår med hela kedjan från planering och provsvetsning (WPQR) till färdigt godkända svetsprocedurspecifikationer (WPS).',
      },
    ],
  },
  {
    slug: 'falgrenovering',
    title: 'Däck- & Fälgrenovering',
    shortDescription: 'Professionell svetsning, riktning och renovering av aluminiumfälgar samt reparation och modifiering av entreprenadredskap och maskindäck.',
    heroText: 'Specialarbeten inom fälgrenovering, aluminiumsvetsning och entreprenad.',
    detailedDescription: `Hedemora Svetsteknik AB utför avancerad däck- och fälgrenovering med fokus på precision och säkerhet. Har du fått sprickor, kantstötningar eller skevheter på aluminiumfälgar kan vi svetsa, rikta och bearbeta fälgen till nyskick.

Vi utför även specialsvetsning av entreprenadredskap, skopor, slitstål och maskinkomponenter som utsätts för hårt mekaniskt slitage.`,
    heroImage: '/service-falgrenovering.webp',
    image: '/service-falgrenovering.webp',
    href: '/tjanster#falgrenovering',
    tag: 'Fälg & Special',
    badge: 'Aluminiumsvetsning',
    highlights: [
      'Svetsning av sprickor och kantstötningar på aluminiumfälgar',
      'Riktning av skeva fälgar och finjustering i svarv',
      'Däckservice och renovering för maskin och personbil',
      'Reparation och förstärkning av skopor och entreprenadverktyg',
    ],
    faq: [
      {
        question: 'Går det att laga en sprucken aluminiumfälg säkert?',
        answer: 'Ja, med rätt TIG-svetsteknik, korrekt värmekontroll och efterföljande bearbetning återställs fälgens ursprungliga styrka och täthet.',
      },
      {
        question: 'Tar ni emot fälgar från hela Dalarna?',
        answer: 'Absolut, vi tar emot fälgar för inlämning i Hedemora eller via bud och frakt från hela regionen.',
      },
    ],
  },
];

export default services;
