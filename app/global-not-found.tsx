import type { Metadata } from 'next';
import { LANG_NAMES, TRANSLATED } from '@/content/i18n';
import { ui } from '@/content/i18n/en';
import './globals.css';

// The page for any address the site does not have. It has no layout around it, so it carries its own frame.
const base = process.env.NEXT_PUBLIC_BASE ?? '';

export const metadata: Metadata = { title: `404 · Found Skills` };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <a href={`${base}/`} className="brand">
            Found Skills
          </a>
        </header>
        <main id="content">
          <section className="hero">
            <p className="eyebrow">404</p>
            <h1>{ui['notFound.title']}</h1>
            <p className="lead">
              {ui['notFound.lead']} <a href={`${base}/`}>{ui['notFound.link']}</a>
            </p>
            <p>
              {TRANSLATED.map((lang) => (
                <a key={lang} href={`${base}/${lang}/`} hrefLang={lang} lang={lang} style={{ marginRight: 16 }}>
                  {LANG_NAMES[lang]}
                </a>
              ))}
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
