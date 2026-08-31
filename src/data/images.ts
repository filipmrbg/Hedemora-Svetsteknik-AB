/**
 * CENTRALIZED IMAGE CONFIGURATION
 *
 * All images used across the template are defined here.
 */

export interface ImageSlot {
  url: string;
  alt: string;
}

export interface SiteImages {
  logo: ImageSlot;
  logoDark?: ImageSlot;
  hero: {
    background: ImageSlot;
  };
  services: {
    industrisvetsning?: ImageSlot;
    jarnvagssvetsning?: ImageSlot;
    kvalitetssakring?: ImageSlot;
    falgrenovering?: ImageSlot;
    nybyggnation?: ImageSlot;
    smahusbyggnation?: ImageSlot;
    renovering?: ImageSlot;
    ombyggnation?: ImageSlot;
    totalentreprenad?: ImageSlot;
    [key: string]: ImageSlot | undefined;
  };
  gallery: ImageSlot[];
  cta: {
    banner: ImageSlot;
    midSection: ImageSlot;
  };
  about: {
    hero: ImageSlot;
    teamMember: ImageSlot;
  };
  whyChooseUs: ImageSlot;
  ideaToResult: ImageSlot;
  portfolio: {
    image: ImageSlot;
    title: string;
    category: string;
  }[];
}

const images: SiteImages = {
  logo: {
    url: '/logo.png',
    alt: 'Hedemora Svetsteknik AB Logotyp',
  },
  logoDark: {
    url: '/logo-dark.png',
    alt: 'Hedemora Svetsteknik AB Logotyp',
  },

  hero: {
    background: {
      url: '/hero-main.webp',
      alt: 'Hedemora Svetsteknik AB industrisvetsning och järnvägssvetsning i Dalarna',
    },
  },

  services: {
    industrisvetsning: {
      url: '/service-industrisvetsning.webp',
      alt: 'Kvalificerad industrisvetsning och licenssvetsning i Hedemora',
    },
    jarnvagssvetsning: {
      url: '/service-jarnvagssvetsning.webp',
      alt: 'Järnvägssvetsning och spårunderhåll',
    },
    kvalitetssakring: {
      url: '/service-kvalitetssakring.webp',
      alt: 'Kvalitetssäkring och svetsansvar ISO 3834-2 och EN 1090 EXC3 EXC4',
    },
    falgrenovering: {
      url: '/service-falgrenovering.webp',
      alt: 'Däck- och fälgrenovering samt aluminiumsvetsning',
    },
    // Backwards compatibility mappings
    nybyggnation: {
      url: '/service-industrisvetsning.webp',
      alt: 'Industrisvetsning',
    },
    smahusbyggnation: {
      url: '/service-industrisvetsning.webp',
      alt: 'Industrisvetsning',
    },
    renovering: {
      url: '/service-jarnvagssvetsning.webp',
      alt: 'Järnvägssvetsning',
    },
    ombyggnation: {
      url: '/service-kvalitetssakring.webp',
      alt: 'Kvalitetssäkring',
    },
    totalentreprenad: {
      url: '/service-falgrenovering.webp',
      alt: 'Fälgrenovering',
    },
  },

  gallery: [
    {
      url: '/gallery/gallery-1.jpg',
      alt: 'Hedemora Svetsteknik AB licensierad TIG-svetsning rostfritt',
    },
    {
      url: '/gallery/gallery-2.jpg',
      alt: 'Hedemora Svetsteknik AB järnvägssvetsning och spårunderhåll',
    },
    {
      url: '/gallery/gallery-3.jpg',
      alt: 'Hedemora Svetsteknik AB stålkonstruktion och industrimontage',
    },
    {
      url: '/gallery/gallery-4.jpg',
      alt: 'Hedemora Svetsteknik AB fälgrenovering och aluminiumsvetsning',
    },
    {
      url: '/gallery/gallery-5.jpg',
      alt: 'Hedemora Svetsteknik AB kvalitetssäkring och kontrollmätning ISO 3834',
    },
    {
      url: '/gallery/gallery-6.jpg',
      alt: 'Hedemora Svetsteknik AB rörgrenrör och tryckkärlssvetsning',
    },
  ],

  cta: {
    banner: {
      url: '/hero-main.webp',
      alt: 'Hedemora Svetsteknik AB svetsuppdrag',
    },
    midSection: {
      url: '/hero-main.webp',
      alt: 'Hedemora Svetsteknik AB verkstad Hedemora',
    },
  },

  about: {
    hero: {
      url: '/about-us.jpg',
      alt: 'Hedemora Svetsteknik AB svetsansvarig och verkstad',
    },
    teamMember: {
      url: '/logo.png',
      alt: 'Teammedlem Hedemora Svetsteknik AB',
    },
  },

  whyChooseUs: {
    url: '/service-kvalitetssakring.webp',
    alt: 'Certifierad kvalitetssäkring enligt ISO 3834-2 och EN 1090',
  },

  ideaToResult: {
    url: '/hero-main.webp',
    alt: 'Från ritning och svetsprocedur till godkänt montage',
  },

  portfolio: [
    {
      image: {
        url: '/gallery/gallery-1.jpg',
        alt: 'Licenssvetsning av rostfria rörsystem',
      },
      title: 'Licenssvetsning Rörsystem',
      category: 'Industrisvetsning',
    },
    {
      image: {
        url: '/gallery/gallery-2.jpg',
        alt: 'Järnvägsunderhåll och spårväxelsvetsning',
      },
      title: 'Järnvägsunderhåll & Spårsvetsning',
      category: 'Järnväg',
    },
    {
      image: {
        url: '/gallery/gallery-3.jpg',
        alt: 'Bärande stålkonstruktioner och industribalkar',
      },
      title: 'Bärande Stålkonstruktioner',
      category: 'Konstruktion',
    },
    {
      image: {
        url: '/gallery/gallery-4.jpg',
        alt: 'Fälgrenovering, riktning och aluminiumsvetsning',
      },
      title: 'Fälgrenovering & Riktning',
      category: 'Specialarbeten',
    },
    {
      image: {
        url: '/gallery/gallery-5.jpg',
        alt: 'Kvalitetskontroll och svetsprocedurer EN 1090',
      },
      title: 'Kvalitetskontroll ISO 3834-2 & EN 1090',
      category: 'Kvalitetssäkring',
    },
    {
      image: {
        url: '/gallery/gallery-6.jpg',
        alt: 'Tryckkärl och processrörgrenrör',
      },
      title: 'Tryckkärl & Rörgrenrör',
      category: 'Licenssvetsning',
    },
  ],
};

export default images;
