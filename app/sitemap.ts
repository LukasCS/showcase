import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';
const SITE = 'https://lukascs.github.io/showcase';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...projects.map((project) => ({ url: `${SITE}/projects/${project.slug}/` }))];
}
