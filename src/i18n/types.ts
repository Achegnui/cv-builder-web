export type Language = 'en' | 'fr';

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    features: string;
    formats: string;
    pricing: string;
    faq: string;
    androidApp: string;
    login: string;
    useOnWeb: string;
    adminDemo: string;
    toggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustNote: string;
    profileCardLabel: string;
    vaultBadge: string;
    assembledCvLabel: string;
    sampleName: string;
    sampleRole: string;
    sampleLocation: string;
    sampleFact1: string;
    sampleFact2: string;
    sampleSkills: string[];
  };
  formatSwitcher: {
    eyebrow: string;
    title: string;
    subtitle: string;
    regions: Record<
      'us' | 'uk' | 'german' | 'europass' | 'academic' | 'technical',
      {
        label: string;
        paper: string;
        photoRule: string;
        dobRule: string;
        lengthRule: string;
        summary: string;
        highlightSectionTitle: string;
        highlightItems: string[];
        extraHeaderNote: string;
      }
    >;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      step: string;
      title: string;
      description: string;
    }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      id: string;
      badge: string;
      title: string;
      description: string;
      detail: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    freePlan: {
      name: string;
      price: string;
      description: string;
      features: string[];
      cta: string;
    };
    passPlan: {
      badge: string;
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
      cta: string;
      paymentNote: string;
      comingSoonNote: string;
      altPrice?: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  android: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadApk: string;
    useWebInstead: string;
    syncNote: string;
    imageAlt: string;
  };
  footer: {
    description: string;
    productHeading: string;
    legalHeading: string;
    privacy: string;
    terms: string;
    refund: string;
    draftTag: string;
    copyright: string;
  };
  legal: {
    draftBannerTitle: string;
    draftBannerBody: string;
    backHome: string;
    privacy: {
      title: string;
      updated: string;
      sections: { heading: string; body: string }[];
    };
    terms: {
      title: string;
      updated: string;
      sections: { heading: string; body: string }[];
    };
    refund: {
      title: string;
      updated: string;
      sections: { heading: string; body: string }[];
    };
  };
}
