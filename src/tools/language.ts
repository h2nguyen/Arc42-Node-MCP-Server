import { normalizeLanguageCode, SUPPORTED_LANGUAGE_CODES, type LanguageCode } from '../templates/locales/index.js';
import type { ToolResponse } from '../types.js';

/** The requested language, or the fallback if none was requested. */
export function resolveLanguage(requested: unknown, fallback: LanguageCode): LanguageCode | ToolResponse {
  if (requested === undefined) return fallback;
  try {
    return normalizeLanguageCode(String(requested));
  } catch {
    return {
      success: false,
      message: `Invalid language code: ${String(requested)}. Supported languages: ${SUPPORTED_LANGUAGE_CODES.join(', ')}`
    };
  }
}
