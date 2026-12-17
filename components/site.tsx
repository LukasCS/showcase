import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { DICTS, fill, type Lang, LANGS, prefix } from '@/content/i18n';
import { GITHUB, PLANNED, projects } from '@/content/projects';
import { LangSwitch } from './lang-switch';

export const SITE = 'https://lukascs.github.io/showcase/';

/** The same page in every language, for the hreflang links: path is the English address, such as /projects/beat-grid/. */
export function alternates(lang: Lang, path: string): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((other) => [other, `${prefix(other)}${path}`]));
  return { canonical: `${prefix(lang)}${path}`, languages: { ...languages, 'x-default': path } };
}

/** The language and country that Open Graph expects for each language of the site (the Portuguese is Brazilian). */
const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR', de: 'de_DE', pt: 'pt_BR' };

export const AUTHOR = { name: 'Lukas Brkovic Leighton', url: 'https://lukascs.github.io/', github: 'https://github.com/LukasCS' };

/** The full address of a page: path is the English address, such as / or /projects/beat-grid/. */
export const pageUrl = (lang: Lang, path: string) => `${SITE.slice(0, -1)}${prefix(lang)}${path}`;

/**
 * What a link preview shows: the Open Graph tags most sites read, and the Twitter card. A page that sets its own
 * openGraph replaces the whole openGraph of its layout, so every page gets the full set from here.
 * picture is a file in public/og made by tools/pictures.mjs: a project's address name, or home.
 */
export function socialMetadata(lang: Lang, path: string, title: string, description: string, picture: string, type: 'website' | 'article' = 'website'): Metadata {
  const image = { url: `og/${picture}.jpg`, width: 1200, height: 630, alt: title };
  return {
    openGraph: {
      type,
      siteName: 'Found Skills',
      title,
      description,
      url: `${prefix(lang)}${path}`,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((other) => other !== lang).map((other) => OG_LOCALE[other]),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function siteMetadata(lang: Lang): Metadata {
  const { ui } = DICTS[lang];
  const description = fill(ui['meta.description'], { count: projects.length });
  return {
    metadataBase: new URL(SITE),
    title: { default: ui['meta.title'], template: ui['meta.titleTemplate'] },
    description,
    authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
    ...socialMetadata(lang, '/', ui['meta.title'], description, 'home'),
  };
}

/** The frame of every page in one language: <html lang>, header with the language switch, footer. */
export function Site({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { ui } = DICTS[lang];
  const home = `${prefix(lang)}/`;
  return (
    <html lang={lang}>
      <body>
        <a className="skip" href="#content">
          {ui['nav.skip']}
        </a>
        <header className="top">
          <Link href={home} className="brand">
            Found Skills
          </Link>
          <nav aria-label="Site">
            <Link href={home}>{ui['nav.projects']}</Link>
            <a href={GITHUB}>{ui['nav.github']}</a>
          </nav>
          <LangSwitch lang={lang} label={ui['nav.language']} />
        </header>
        <main id="content">
          {ui['translation.note'] && (
            <p className="translated" lang={lang}>
              {ui['translation.note']}
            </p>
          )}
          {children}
        </main>
        <footer className="foot">
          <p>{fill(ui['foot.finished'], { count: projects.filter((project) => project.row).length, planned: PLANNED })}</p>
          <p>
            {ui['foot.builtWith']} <a href={`${GITHUB}/showcase`}>{ui['foot.source']}</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
