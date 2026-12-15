import type { Metadata, Viewport } from 'next';
import { alternates, Site, siteMetadata } from '@/components/site';
import '../globals.css';

// English, at the addresses the site always had. The other languages have their own root layout in app/[lang].
export const metadata: Metadata = { ...siteMetadata('en'), alternates: alternates('en', '/') };

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#14130f' },
  ],
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Site lang="en">{children}</Site>;
}
