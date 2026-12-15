import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { alternates, Site, siteMetadata } from '@/components/site';
import { isLang, TRANSLATED } from '@/content/i18n';
import '../globals.css';

// French, German and Portuguese: /fr/, /de/, /pt/. Their own root layout gives each page the right <html lang>.
export const dynamicParams = false;
export function generateStaticParams() {
  return TRANSLATED.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { ...siteMetadata(lang), alternates: alternates(lang, '/') };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#14130f' },
  ],
};

export default async function LanguageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || lang === 'en') notFound();
  return <Site lang={lang}>{children}</Site>;
}
