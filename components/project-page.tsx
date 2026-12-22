import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Demo } from '@/components/demo';
import { Shot } from '@/components/shot';
import { alternates } from '@/components/site';
import { DICTS, fill, type Lang, prefix } from '@/content/i18n';
import { bySlug, GITHUB, projects } from '@/content/projects';

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const found = bySlug(slug);
  if (!found) return {};
  const project = DICTS[lang].localize(found);
  return {
    title: `${project.name} (${project.skill})`,
    description: project.tagline,
    alternates: alternates(lang, `/projects/${project.slug}/`),
    openGraph: { title: project.name, description: project.tagline },
  };
}

/** One project in one language. */
export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const found = bySlug(slug);
  if (!found) notFound();
  const { ui, localize } = DICTS[lang];
  const project = localize(found);
  const index = projects.indexOf(found);
  const before = projects[index - 1];
  const after = projects[index + 1];
  const repo = `${GITHUB}/${project.slug}`;
  const at = prefix(lang);
  const demo = {
    title: ui['demo.title'],
    stop: ui['demo.stop'],
    start: fill(ui['demo.start'], { name: project.name }),
    loadsFrom: ui['demo.loadsFrom'],
    iframeTitle: fill(ui['demo.iframeTitle'], { name: project.name }),
  };

  return (
    <article className="project">
      <p className="eyebrow">{project.row ? fill(ui['project.eyebrow'], { row: project.row, skill: project.skill }) : fill(ui['project.eyebrowExtra'], { skill: project.skill })}</p>
      <h1>{project.name}</h1>
      <p className="lead">{project.tagline}</p>
      <p className="actions">
        {project.live && (
          <a className="button" href={project.live.url}>
            {project.live.label}
          </a>
        )}
        <a className={project.live ? 'button quiet' : 'button'} href={repo}>
          {ui['project.readCode']}
        </a>
      </p>

      {project.live?.embed && <Demo url={project.live.url} labels={demo} />}

      <div className="columns">
        <section aria-labelledby="what">
          <h2 id="what">{ui['project.what']}</h2>
          {project.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {project.noLive && (
            <p className="note">
              <strong>{ui['project.noAddress']}</strong> {project.noLive}
            </p>
          )}
        </section>
        <aside>
          <section aria-labelledby="checked">
            <h2 id="checked">{ui['project.checked']}</h2>
            <ul className="checks">
              {project.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="stack">
            <h2 id="stack">{ui['project.stack']}</h2>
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
          <h2 id="pictures">{ui['project.pictures']}</h2>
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

      <nav className="turn" aria-label={ui['project.otherProjects']}>
        {before ? (
          <Link href={`${at}/projects/${before.slug}/`} rel="prev">
            <span>{ui['project.before']}</span> {before.name}
          </Link>
        ) : (
          <span />
        )}
        {after ? (
          <Link href={`${at}/projects/${after.slug}/`} rel="next">
            <span>{ui['project.next']}</span> {after.name}
          </Link>
        ) : (
          <Link href={`${at}/`}>
            <span>{ui['project.backTo']}</span> {ui['project.allProjects']}
          </Link>
        )}
      </nav>
    </article>
  );
}
