import type { LanguageConfig } from '../../types/content';
import { italianConfig } from './it';

export const LANGUAGES: Record<string, LanguageConfig> = {
  it: italianConfig,
};

export function getLanguage(code: string): LanguageConfig {
  return LANGUAGES[code] ?? italianConfig;
}
