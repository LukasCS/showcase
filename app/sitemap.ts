import type { MetadataRoute } from 'next';
import { LANGS, prefix } from '@/content/i18n';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';
const SITE = 'https://lukascs.github.io/showcase';

/** Every page in every language, each with its versions in the other languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...projects.map((project) => `/projects/${project.slug}/`)];
  return LANGS.flatMap((lang) =>
    paths.map((path) => ({
      url: `${SITE}${prefix(lang)}${path}`,
      alternates: { languages: Object.fromEntries(LANGS.map((other) => [other, `${SITE}${prefix(other)}${path}`])) },
    })),
  );
}
