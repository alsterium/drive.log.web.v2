export type Language = "ja" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface CoreFeature {
  title: string;
  description: string;
  bullets: string[];
}

export interface ShowcaseFeature {
  title: string;
  description: string;
  imageIndexes: number[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  trial?: string;
  cta: string;
  highlighted?: boolean;
}

export interface Translations {
  nav: {
    about: string;
    features: string;
    pricing: string;
    download: string;
  };
  hero: {
    appName: string;
    tagline: string;
    description: string;
    downloadBtn: string;
    badge: string;
  };
  coreFeatures: {
    sectionTitle: string;
    features: CoreFeature[];
  };
  featureShowcase: {
    sectionTitle: string;
    features: ShowcaseFeature[];
  };
  screenshots: {
    sectionTitle: string;
  };
  pricing: {
    sectionTitle: string;
    plans: PricingPlan[];
  };
  downloadCta: {
    title: string;
    btn: string;
    requirement: string;
    free: string;
  };
  footer: {
    privacy: string;
    terms: string;
    support: string;
    copyright: string;
  };
}

export interface LegalTranslations {
  title: string;
  sections: {
    heading: string;
    content: string | string[];
  }[];
}
