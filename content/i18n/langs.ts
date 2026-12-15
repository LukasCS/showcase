/**
 * The languages and the small helpers the browser needs. Kept apart from the dictionaries, so the parts that
 * run in the browser (the filter, the language switch) do not carry the texts of all four languages.
 */
export type Lang = 'en' | 'fr' | 'de' | 'pt';

export const LANGS: Lang[] = ['en', 'fr', 'de', 'pt'];
/** Each language under its own name, so a reader finds theirs whatever the page is in. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français', de: 'Deutsch', pt: 'Português' };

export const isLang = (value: string): value is Lang => (LANGS as string[]).includes(value);

/** The start of every address in a language: '' for English, '/fr' for French. */
export const prefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);

/** Puts values into a ui text: fill(ui['grid.countAll'], { count: 61 }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
