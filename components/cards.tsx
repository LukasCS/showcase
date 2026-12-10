import Link from 'next/link';
import { Cover } from '@/components/shot';
import type { Project } from '@/content/projects';

function Card({ project, first }: { project: Project; first: boolean }) {
  return (
    <li className="card">
      <Cover project={project} first={first} />
      <div className="card-text">
        <p className="skill">{project.skill}</p>
        <h2>
          <Link href={`/projects/${project.slug}/`}>{project.name}</Link>
        </h2>
        <p>{project.tagline}</p>
        <p className="where">{project.live ? 'Runs in the browser' : 'Runs with one command'}</p>
      </div>
    </li>
  );
}

export function Grid({ shown }: { shown: Project[] }) {
  return (
    <ul className="grid" id="projects">
      {shown.map((project, index) => (
        <Card key={project.slug} project={project} first={index < 3} />
      ))}
    </ul>
  );
}
