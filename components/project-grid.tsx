'use client';

import { type ReadonlyURLSearchParams, usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Grid } from '@/components/cards';
import { fill, type Lang } from '@/content/i18n/langs';
import { type Kind, kinds, type Project } from '@/content/projects';

type Filter = { kind: Kind | null; onlyLive: boolean };
export type GridLabels = {
  heading: string;
  all: string;
  filterGroup: string;
  onlyLive: string;
  countAll: string;
  countSome: string;
  none: string;
  kinds: Record<Kind, string>;
  card: { live: string; recorded: string; noLive: string };
};

const base = process.env.NEXT_PUBLIC_BASE ?? '';
const read = (params: ReadonlyURLSearchParams): Filter => ({
  kind: kinds.find((candidate) => candidate === params.get('kind')) ?? null,
  onlyLive: params.get('live') === '1',
});

/** The cards with their filter. The chosen filter is in the address (?kind=game), so it can be linked. */
export function ProjectGrid({ lang, all, labels }: { lang: Lang; all: Project[]; labels: GridLabels }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const [filter, setFilter] = useState(() => read(params));
  // The address can change without a click here (a link to ?kind=tool, the back button): follow it.
  useEffect(() => setFilter(read(params)), [params]);
  const { kind, onlyLive } = filter;
  const shown = all.filter((project) => (!kind || project.kinds.includes(kind)) && (!onlyLive || (project.live && !project.live.recorded)));

  // A click shows its result at once; the address is rewritten next to it, without a new history entry.
  const go = (change: Partial<Filter>) => {
    const next = { ...filter, ...change };
    setFilter(next);
    const query = new URLSearchParams({ ...(next.kind ? { kind: next.kind } : {}), ...(next.onlyLive ? { live: '1' } : {}) }).toString();
    window.history.replaceState(null, '', query ? `${base}${pathname}?${query}` : `${base}${pathname}`);
  };

  return (
    <section aria-labelledby="projects-title">
      <h2 id="projects-title" className="sr">
        {labels.heading}
      </h2>
      <div className="filters" role="group" aria-label={labels.filterGroup}>
        <button type="button" aria-pressed={!kind} onClick={() => go({ kind: null })}>
          {labels.all}
        </button>
        {kinds.map((candidate) => (
          <button key={candidate} type="button" aria-pressed={kind === candidate} onClick={() => go({ kind: kind === candidate ? null : candidate })}>
            {labels.kinds[candidate]}
          </button>
        ))}
        <label className="tick">
          <input type="checkbox" checked={onlyLive} onChange={(event) => go({ onlyLive: event.target.checked })} />
          {labels.onlyLive}
        </label>
      </div>
      <p className="count" role="status">
        {shown.length === all.length ? fill(labels.countAll, { count: all.length }) : fill(labels.countSome, { shown: shown.length, count: all.length })}
      </p>
      {shown.length ? <Grid shown={shown} lang={lang} labels={labels.card} /> : <p className="none">{labels.none}</p>}
    </section>
  );
}
