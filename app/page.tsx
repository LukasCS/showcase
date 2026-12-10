import { Suspense } from 'react';
import { Grid } from '@/components/cards';
import { PLANNED, projects } from '@/content/projects';
import { ProjectGrid } from './project-grid';

export default function Home() {
  const live = projects.filter((project) => project.live).length;
  return (
    <>
      <section className="hero">
        <p className="eyebrow">One project per skill</p>
        <h1>Skills are easier to believe when you can play with them.</h1>
        <p className="lead">
          A list of {PLANNED} skills that job postings ask for, and one project for each: small, finished, and useful or fun. {projects.length} are done. {live} of them run right here in the browser.
        </p>
      </section>
      {/* The grid reads the filter from the address, which exists only in the browser: until then, all cards. */}
      <Suspense fallback={<StaticGrid />}>
        <ProjectGrid />
      </Suspense>
    </>
  );
}

/** What is in the HTML file before the browser takes over: every card, no filter. */
function StaticGrid() {
  return (
    <section aria-labelledby="projects-title">
      <h2 id="projects-title" className="sr">
        Projects
      </h2>
      <p className="count">All {projects.length} projects</p>
      <Grid shown={projects} />
    </section>
  );
}
