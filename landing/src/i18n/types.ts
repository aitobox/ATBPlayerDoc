import type { ShowcaseSectionId } from '../data/site';

export interface PersonaCardCopy {
  icon: 'cinema' | 'language' | 'privacy' | 'library';
  title: string;
  description: string;
  linkLabel: string;
  targetAnchor: `#${ShowcaseSectionId}`;
}

export interface ShowcaseSectionCopy {
  title: string;
  subtitle: string;
  hotspots: readonly [string, string, string];
  tabs: Record<string, { label: string; alt: string }>;
}

export interface SpecCardCopy {
  title: string;
  description: string;
}

export interface LandingCopy {
  meta: {
    title: string;
    description: string;
  };
  header: {
    platformPill: string;
    nav: {
      playback: string;
      aiStudio: string;
      library: string;
      customize: string;
      pricing: string;
    };
    appStoreCta: string;
    userGuideCta: string;
    contactLabel: string;
    selectLanguageAria: string;
    menuAria: string;
    themeToggleAria: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    description: string;
    primaryCta: string;
    guideCta: string;
    exploreCta: string;
    hotspots: readonly [string, string, string];
    imageAlt: string;
  };
  whoNeeds: {
    badge: string;
    title: string;
    description: string;
    cards: readonly [PersonaCardCopy, PersonaCardCopy, PersonaCardCopy, PersonaCardCopy];
  };
  sections: Record<ShowcaseSectionId, ShowcaseSectionCopy>;
  pricing: {
    title: string;
    subtitle: string;
    badge: string;
    tierTitle: string;
    priceSub: string;
    features: readonly [string, string, string, string];
    cta: string;
    guarantee: string;
    specs: readonly [SpecCardCopy, SpecCardCopy, SpecCardCopy, SpecCardCopy];
  };
  conversion: {
    title: string;
    primaryCta: string;
    guideCta: string;
  };
  footer: {
    copyright: string;
    privacyPolicy: string;
    communityForum: string;
    contact: string;
  };
  lightbox: {
    dialogAria: string;
    closeAria: string;
    zoomHint: string;
  };
  privacyRedirect: {
    title: string;
    message: string;
    linkLabel: string;
  };
}
