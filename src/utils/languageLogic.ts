export type Language = 'en' | 'kn';

export const LANGUAGE_STORAGE_KEY = 'mytri-trust-language';

export const SUPPORTED_LANGUAGES: readonly Language[] = ['en', 'kn'];

export function normalizeLanguage(raw: string | null | undefined): Language {
  const value = raw?.trim().toLowerCase() ?? '';
  if (value === 'kn' || value.startsWith('kn-') || value === 'kannada') {
    return 'kn';
  }
  return 'en';
}

export function getNextLanguage(current: Language): Language {
  return current === 'en' ? 'kn' : 'en';
}

export function readStoredLanguage(
  storage?: Pick<Storage, 'getItem'> | null
): Language {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? (() => {
            try {
              return window.localStorage;
            } catch {
              return null;
            }
          })()
        : null;

  if (!target) {
    return 'en';
  }

  try {
    return normalizeLanguage(target.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function writeStoredLanguage(
  language: Language,
  storage?: Pick<Storage, 'setItem'> | null
): boolean {
  const target =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? (() => {
            try {
              return window.localStorage;
            } catch {
              return null;
            }
          })()
        : null;

  if (!target) {
    return false;
  }

  try {
    target.setItem(LANGUAGE_STORAGE_KEY, language);
    return true;
  } catch {
    return false;
  }
}
