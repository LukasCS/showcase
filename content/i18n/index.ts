/**
 * The four languages of the site. English lives at the old addresses (/, /projects/<slug>/); every other
 * language lives under its code (/fr/, /fr/projects/<slug>/). The pages, the sitemap and the tests read this.
 */
import type { Project } from '../projects';
import * as de from './de';
import * as en from './en';
import * as fr from './fr';
import type { Lang } from './langs';
import * as pt from './pt';

export * from './langs';

export type UiKey = keyof typeof en.ui;
export type Dict = { lang: Lang; ui: Record<UiKey, string>; localize: (project: Project) => Project };

export const TRANSLATED = ['fr', 'de', 'pt'] as const;

export const DICTS: Record<Lang, Dict> = {
  en: { lang: 'en', ui: en.ui, localize: en.localize },
  fr: { lang: 'fr', ui: fr.ui, localize: fr.localize },
  de: { lang: 'de', ui: de.ui, localize: de.localize },
  pt: { lang: 'pt', ui: pt.ui, localize: pt.localize },
};
