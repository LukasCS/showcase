import { Suspense } from 'react';
import { Grid } from '@/components/cards';
import { ProjectGrid } from '@/components/project-grid';
import { JsonLd } from '@/components/json-ld';
import { AUTHOR, pageUrl, SITE } from '@/components/site';
import { DICTS, fill, type Lang, LANGS } from '@/content/i18n';
import { PLANNED, projects } from '@/content/projects';

/**
 * Structured data for search engines: the site, its author, and this page. The list of projects is left out: no
 * search feature uses it for this kind of page, and it made the home page 24 KB larger (measured in showcase-seo).
 */
function homeData(lang: Lang) {
  const { ui } = DICTS[lang];
  const url = pageUrl(lang, '/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}#website`,
        name: 'Found Skills',
        url: SITE,
        description: fill(ui['meta.description'], { count: projects.length }),
        inLanguage: LANGS,
        author: { '@id': `${SITE}#author` },
      },
      { '@type': 'Person', '@id': `${SITE}#author`, name: AUTHOR.name, url: AUTHOR.url, sameAs: [AUTHOR.github] },
      {
        '@type': 'CollectionPage',
        '@id': url,
        url,
        name: ui['meta.title'],
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}#website` },
      },
    ],
  };
}

/** The first page in one language. */
export function Home({ lang }: { lang: Lang }) {
  const { ui, localize } = DICTS[lang];
  const shown = projects.map(localize);
  const planned = projects.filter((project) => project.row); // the sentence is about the plan only
  const live = planned.filter((project) => project.live && !project.live.recorded).length;
  const labels = {
    heading: ui['grid.heading'],
    all: ui['grid.all'],
    filterGroup: ui['grid.filterGroup'],
    onlyLive: ui['grid.onlyLive'],
    countAll: ui['grid.countAll'],
    countSome: ui['grid.countSome'],
    none: ui['grid.none'],
    kinds: { game: ui['kind.game'], tool: ui['kind.tool'], library: ui['kind.library'], backend: ui['kind.backend'], learning: ui['kind.learning'] },
    card: { live: ui['card.live'], recorded: ui['card.recorded'], noLive: ui['card.noLive'] },
  };
  return (
    <>
      <JsonLd data={homeData(lang)} />
      <section className="hero">
        <p className="eyebrow">{ui['home.eyebrow']}</p>
        <h1>{ui['home.title']}</h1>
        <p className="lead">{fill(ui['home.lead'], { planned: PLANNED, count: planned.length, live })}</p>
      </section>
      {/* The grid reads the filter from the address, which exists only in the browser: until then, all cards. */}
      <Suspense
        fallback={
          <section aria-labelledby="projects-title">
            <h2 id="projects-title" className="sr">
              {labels.heading}
            </h2>
            <p className="count">{fill(labels.countAll, { count: projects.length })}</p>
            <Grid shown={shown} lang={lang} labels={labels.card} />
          </section>
        }
      >
        <ProjectGrid lang={lang} all={shown} labels={labels} />
      </Suspense>
    </>
  );
}
