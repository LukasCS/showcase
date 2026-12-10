import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Shot } from '@/components/shot';
import { bySlug, GITHUB, projects } from '@/content/projects';
import { Demo } from './demo';

// One HTML file per project, made at build time. An address that is not in this list is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const project = bySlug((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} (${project.skill})`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: { title: project.name, description: project.tagline },
  };
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const project = bySlug((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const before = projects[index - 1];
  const after = projects[index + 1];
  const repo = `${GITHUB}/${project.slug}`;

  return (
    <article className="project">
      <p className="eyebrow">
        Skill {project.row} of the plan: {project.skill}
      </p>
      <h1>{project.name}</h1>
      <p className="lead">{project.tagline}</p>
      <p className="actions">
        {project.live && (
          <a className="button" href={project.live.url}>
            {project.live.label}
          </a>
        )}
        <a className={project.live ? 'button quiet' : 'button'} href={repo}>
          Read the code
        </a>
      </p>

      {project.live?.embed && <Demo url={project.live.url} name={project.name} />}

      <div className="columns">
        <section aria-labelledby="what">
          <h2 id="what">What it is</h2>
          {project.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {project.noLive && (
            <p className="note">
              <strong>No public address.</strong> {project.noLive}
            </p>
          )}
        </section>
        <aside>
          <section aria-labelledby="checked">
            <h2 id="checked">How it was checked</h2>
            <ul className="checks">
              {project.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="stack">
            <h2 id="stack">Built with</h2>
            <ul className="tags">
              {project.stack.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {project.shots.length > 0 && (
        <section aria-labelledby="pictures">
          <h2 id="pictures">Pictures</h2>
          <div className="shots">
            {project.shots.map((shot, n) => (
              <figure key={shot.file}>
                <Shot file={shot.file} alt={shot.alt} wide="(max-width: 1100px) 100vw, 1040px" first={n === 0 && !project.live?.embed} />
                <figcaption>{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="turn" aria-label="Other projects">
        {before ? (
          <Link href={`/projects/${before.slug}/`} rel="prev">
            <span>Before</span> {before.name}
          </Link>
        ) : (
          <span />
        )}
        {after ? (
          <Link href={`/projects/${after.slug}/`} rel="next">
            <span>Next</span> {after.name}
          </Link>
        ) : (
          <Link href="/">
            <span>Back to</span> all projects
          </Link>
        )}
      </nav>
    </article>
  );
}
