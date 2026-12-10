'use client';

import { type ReadonlyURLSearchParams, usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Grid } from '@/components/cards';
import { type Kind, kinds, projects } from '@/content/projects';

const LABELS: Record<Kind, string> = { game: 'Games', tool: 'Tools', library: 'Libraries', backend: 'Backends', learning: 'Learn by playing' };

type Filter = { kind: Kind | null; onlyLive: boolean };
const base = process.env.NEXT_PUBLIC_BASE ?? '';
const read = (params: ReadonlyURLSearchParams): Filter => ({
  kind: kinds.find((candidate) => candidate === params.get('kind')) ?? null,
  onlyLive: params.get('live') === '1',
});

/** The cards with their filter. The chosen filter is in the address (?kind=game), so it can be linked. */
export function ProjectGrid() {
  const pathname = usePathname();
  const params = useSearchParams();
  const [filter, setFilter] = useState(() => read(params));
  // The address can change without a click here (a link to ?kind=tool, the back button): follow it.
  useEffect(() => setFilter(read(params)), [params]);
  const { kind, onlyLive } = filter;
  const shown = projects.filter((project) => (!kind || project.kinds.includes(kind)) && (!onlyLive || project.live));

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
        Projects
      </h2>
      <div className="filters" role="group" aria-label="Filter the projects">
        <button type="button" aria-pressed={!kind} onClick={() => go({ kind: null })}>
          All
        </button>
        {kinds.map((candidate) => (
          <button key={candidate} type="button" aria-pressed={kind === candidate} onClick={() => go({ kind: kind === candidate ? null : candidate })}>
            {LABELS[candidate]}
          </button>
        ))}
        <label className="tick">
          <input type="checkbox" checked={onlyLive} onChange={(event) => go({ onlyLive: event.target.checked })} />
          Only what runs in the browser
        </label>
      </div>
      <p className="count" role="status">
        {shown.length === projects.length ? `All ${projects.length} projects` : `${shown.length} of ${projects.length} projects`}
      </p>
      {shown.length ? <Grid shown={shown} /> : <p className="none">Nothing fits both filters. Take one away.</p>}
    </section>
  );
}
