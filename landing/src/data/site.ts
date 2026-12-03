export type LocaleCode =
  | 'en'
  | 'zh'
  | 'zh-tw'
  | 'ja'
  | 'ko'
  | 'de'
  | 'es'
  | 'fr'
  | 'it'
  | 'pt'
  | 'ru';

export interface LocaleMeta {
  code: LocaleCode;
  htmlLang: string;
  hreflang: string;
  nativeName: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'en', htmlLang: 'en', hreflang: 'en', nativeName: 'English' },
  { code: 'zh', htmlLang: 'zh-CN', hreflang: 'zh-Hans', nativeName: '简体中文' },
  { code: 'zh-tw', htmlLang: 'zh-TW', hreflang: 'zh-Hant', nativeName: '繁體中文' },
  { code: 'ja', htmlLang: 'ja', hreflang: 'ja', nativeName: '日本語' },
  { code: 'ko', htmlLang: 'ko', hreflang: 'ko', nativeName: '한국어' },
  { code: 'de', htmlLang: 'de', hreflang: 'de', nativeName: 'Deutsch' },
  { code: 'es', htmlLang: 'es', hreflang: 'es', nativeName: 'Español' },
  { code: 'fr', htmlLang: 'fr', hreflang: 'fr', nativeName: 'Français' },
  { code: 'it', htmlLang: 'it', hreflang: 'it', nativeName: 'Italiano' },
  { code: 'pt', htmlLang: 'pt', hreflang: 'pt', nativeName: 'Português' },
  { code: 'ru', htmlLang: 'ru', hreflang: 'ru', nativeName: 'Русский' },
] as const;

export const LOCALE_CODES: readonly LocaleCode[] = LOCALES.map((l) => l.code);

export const SITE = {
  brandName: 'ATBPlayer',
  domain: 'https://player.aitobox.com',
  appStoreUrl: 'https://apps.apple.com/app/id6840287334',
  contactEmail: 'aitobox@outlook.com',
  forumUrl: 'https://www.reddit.com/r/AIToBox/',
  priceDisplay: '$6.99',
  trialDays: 90,
  copyrightYear: 2026,
  copyrightHolder: 'AIToBox.com',
  copyrightUrl: 'https://aitobox.com/',
  heroImage: 'hero-cinema-player.png',
} as const;

export type ShowcaseSectionId = 'playback' | 'ai-studio' | 'library' | 'customize';

export interface ShowcaseTabConfig {
  id: string;
  image: string;
}

export interface ShowcaseSectionConfig {
  id: ShowcaseSectionId;
  targetImgId: string;
  tabs: readonly ShowcaseTabConfig[];
}

export const SHOWCASE_SECTIONS: readonly ShowcaseSectionConfig[] = [
  {
    id: 'playback',
    targetImgId: 'img-playback',
    tabs: [
      { id: 'dropzone', image: '01-welcome-dropzone.png' },
      { id: 'controls', image: '02-player-controls-annotated.png' },
      { id: 'audio-eq', image: '02-audio-eq-inspector.png' },
    ],
  },
  {
    id: 'ai-studio',
    targetImgId: 'img-ai-studio',
    tabs: [
      { id: 'ai-menu', image: '03-subtitle-ai-menu.png' },
      { id: 'word-lookup', image: '03-word-lookup-and-transcript.png' },
    ],
  },
  {
    id: 'library',
    targetImgId: 'img-library',
    tabs: [
      { id: 'media-library', image: '04-media-library.png' },
      { id: 'playlists', image: '04-playlists.png' },
    ],
  },
  {
    id: 'customize',
    targetImgId: 'img-customize',
    tabs: [
      { id: 'ai-models', image: '05-settings-ai-models.png' },
      { id: 'shortcuts', image: '06-shortcuts-modal.png' },
    ],
  },
] as const;

export const ALL_SCREENSHOTS: readonly string[] = [
  SITE.heroImage,
  ...SHOWCASE_SECTIONS.flatMap((section) => section.tabs.map((tab) => tab.image)),
];

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  const found = LOCALES.find((item) => item.code === code);
  if (!found) {
    throw new Error(`Unsupported locale: ${code}`);
  }
  return found;
}
