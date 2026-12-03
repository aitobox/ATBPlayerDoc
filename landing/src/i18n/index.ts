import type { LocaleCode } from '../data/site';
import type { LandingCopy } from './types';
import { en } from './en';
import { zh } from './zh';
import { zhTw } from './zh-tw';
import { ja } from './ja';
import { ko } from './ko';
import { de } from './de';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pt } from './pt';
import { ru } from './ru';

export const DICTIONARIES: Record<LocaleCode, LandingCopy> = {
  en,
  zh,
  'zh-tw': zhTw,
  ja,
  ko,
  de,
  es,
  fr,
  it,
  pt,
  ru,
};

export function getCopy(lang: LocaleCode): LandingCopy {
  return DICTIONARIES[lang];
}
