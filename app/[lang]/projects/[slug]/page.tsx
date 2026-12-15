import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectPage, projectMetadata } from '@/components/project-page';
import { isLang } from '@/content/i18n';
import { projects } from '@/content/projects';

// Every project in every translated language; the languages come from the layout above.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  return isLang(lang) ? projectMetadata(lang, slug) : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  return <ProjectPage lang={lang} slug={slug} />;
}
