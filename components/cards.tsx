import Link from 'next/link';
import { Cover } from '@/components/shot';
import { type Lang, prefix } from '@/content/i18n/langs';
import type { Project } from '@/content/projects';

type CardLabels = { live: string; recorded: string; noLive: string };

function Card({ project, first, lang, labels }: { project: Project; first: boolean; lang: Lang; labels: CardLabels }) {
  return (
    <li className="card">
      <Cover project={project} first={first} />
      <div className="card-text">
        <p className="skill">{project.skill}</p>
        <h2>
          <Link href={`${prefix(lang)}/projects/${project.slug}/`}>{project.name}</Link>
        </h2>
        <p>{project.tagline}</p>
        <p className="where">{project.live ? (project.live.recorded ? labels.recorded : labels.live) : labels.noLive}</p>
      </div>
    </li>
  );
}

export function Grid({ shown, lang, labels }: { shown: Project[]; lang: Lang; labels: CardLabels }) {
  return (
    <ul className="grid" id="projects">
      {shown.map((project, index) => (
        <Card key={project.slug} project={project} first={index < 3} lang={lang} labels={labels} />
      ))}
    </ul>
  );
}
