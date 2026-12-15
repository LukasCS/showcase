'use client';

import { usePathname } from 'next/navigation';
import { type Lang, LANG_NAMES, LANGS, prefix } from '@/content/i18n/langs';

const base = process.env.NEXT_PUBLIC_BASE ?? '';

/** The same page in the other languages. Plain links: each language has its own root layout and <html lang>. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  // The address without the base path and without the language: /fr/projects/beat-grid/ becomes /projects/beat-grid/.
  const pathname = usePathname() ?? '/';
  const rest = pathname.replace(/^\/(fr|de|pt)(?=\/|$)/, '') || '/';
  const path = rest.endsWith('/') ? rest : `${rest}/`;
  return (
    <nav className="langs" aria-label={label}>
      <ul>
        {LANGS.map((other) => (
          <li key={other}>
            {other === lang ? (
              <span aria-current="page" lang={other}>
                {other.toUpperCase()}
                <span className="sr"> {LANG_NAMES[other]}</span>
              </span>
            ) : (
              <a href={`${base}${prefix(other)}${path}`} hrefLang={other} lang={other}>
                {other.toUpperCase()}
                <span className="sr"> {LANG_NAMES[other]}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
