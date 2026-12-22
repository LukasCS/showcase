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

export function siteMetadata(lang: Lang): Metadata {
  const { ui } = DICTS[lang];
  return {
    metadataBase: new URL(SITE),
    title: { default: ui['meta.title'], template: ui['meta.titleTemplate'] },
    description: fill(ui['meta.description'], { count: projects.length }),
    authors: [{ name: 'Lukas Brkovic Leighton', url: 'https://github.com/LukasCS' }],
    openGraph: { type: 'website', siteName: 'Found Skills', url: `${SITE.slice(0, -1)}${prefix(lang)}/`, locale: lang },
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
