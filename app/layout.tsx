import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { GITHUB, PLANNED, projects } from '@/content/projects';
import './globals.css';

const SITE = 'https://lukascs.github.io/showcase/';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Found Skills: one project per skill', template: '%s · Found Skills' },
  description: `${projects.length} finished projects, each built to learn and show one skill: games, tools and backends you can try in the browser.`,
  openGraph: { type: 'website', siteName: 'Found Skills', url: SITE },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#14130f' },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to the content
        </a>
        <header className="top">
          <Link href="/" className="brand">
            Found Skills
          </Link>
          <nav aria-label="Site">
            <Link href="/">Projects</Link>
            <a href={GITHUB}>GitHub</a>
          </nav>
        </header>
        <main id="content">{children}</main>
        <footer className="foot">
          <p>
            {projects.length} of {PLANNED} planned projects are finished. Each one was seen working before it was listed here.
          </p>
          <p>
            Built with Next.js as plain files. <a href={`${GITHUB}/showcase`}>Source of this site</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
