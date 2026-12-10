import Image from 'next/image';
import type { Project } from '@/content/projects';
import sizes from '@/content/shots.json';

const known = sizes as Record<string, { width: number; height: number }>;

/** One picture of a project, in the width the reader's screen needs. */
export function Shot({ file, alt, wide, first }: { file: string; alt: string; wide: string; first?: boolean }) {
  const { width, height } = known[file];
  return <Image src={file} alt={alt} width={width} height={height} sizes={wide} priority={first} className="shot" />;
}

/** The top of a card: the first picture, or the name set large for a project without pictures. */
export function Cover({ project, first }: { project: Project; first?: boolean }) {
  const shot = project.shots[0];
  if (!shot) {
    return (
      <div className="cover cover-text" aria-hidden="true">
        <span>{project.skill}</span>
      </div>
    );
  }
  return (
    <div className="cover">
      <Shot file={shot.file} alt="" wide="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 360px" first={first} />
    </div>
  );
}
