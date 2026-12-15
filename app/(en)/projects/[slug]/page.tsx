import type { Metadata } from 'next';
import { ProjectPage, projectMetadata } from '@/components/project-page';
import { projects } from '@/content/projects';

// One HTML file per project, made at build time. An address that is not in this list is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return projectMetadata('en', (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProjectPage lang="en" slug={(await params).slug} />;
}
