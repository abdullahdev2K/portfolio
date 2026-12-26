import Image from 'next/image';
import { Bento, SectionTitle } from '@/components/Bento';
import { Tile } from '@/components/Tile';
import { projects, site } from '@/lib/site';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

const linkClass = 'text-primary underline underline-offset-4 hover:text-foreground';

function ProjectTile({ project, large }: { project: Project; large: boolean }) {
  return (
    <Tile
      as="article"
      glow
      className={cn(
        'col-span-2 flex p-[18px]',
        large ? 'flex-col gap-x-9 gap-y-5 lg:col-span-4 lg:flex-row' : 'flex-col gap-5',
      )}
    >
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden rounded-xl bg-raised lg:aspect-auto',
          large ? 'lg:h-[clamp(240px,34vw,480px)] lg:flex-[1.6]' : 'lg:h-[clamp(220px,24vw,320px)]',
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={large ? '(min-width: 1024px) 780px, 100vw' : '(min-width: 1024px) 620px, 100vw'}
          className="object-cover object-top"
        />
      </div>
      <div className={cn('px-2.5 pb-1', large && 'flex flex-col justify-end lg:flex-1 lg:pb-2')}>
        <h3
          className={cn(
            'mb-3 font-extrabold',
            large
              ? 'text-[clamp(32px,3.1vw,44px)] leading-[1.02] tracking-[-0.035em]'
              : 'text-[28px] leading-[1.1] tracking-[-0.025em]',
          )}
        >
          {project.title}
        </h3>
        <p className="mb-3 text-muted">{project.description}</p>
        <p className="mb-2 font-bold">{project.tags.join(', ')}</p>
        <div className="flex gap-6 leading-[44px] font-bold">
          {project.liveLink && (
            <a href={project.liveLink} className={linkClass}>
              Live site
            </a>
          )}
          {project.githubLink && (
            <a href={project.githubLink} className={linkClass}>
              Code
            </a>
          )}
        </div>
      </div>
    </Tile>
  );
}

export function Projects() {
  return (
    <section id="work" className="pt-[clamp(72px,8vw,120px)]">
      <SectionTitle>Things I&rsquo;ve built</SectionTitle>
      <Bento>
        {projects.map((project, i) => (
          <ProjectTile key={project.title} project={project} large={i === 0} />
        ))}
        {projects.length === 0 && (
          <Tile
            glow
            className="col-span-2 flex min-h-[340px] flex-col justify-end p-[clamp(28px,3vw,40px)] lg:col-span-4"
          >
            <h3 className="mb-4 max-w-[760px] text-balance text-[clamp(32px,4.2vw,58px)] leading-none font-extrabold tracking-[-0.04em]">
              Project write-ups are on their way
            </h3>
            <p className="mb-4 max-w-[560px] text-muted">
              I&rsquo;m putting together a few that show what I built and why. Until then, ask me
              about my work or look around my GitHub.
            </p>
            <div className="flex gap-6 leading-[44px] font-bold">
              <a href="#contact" className={linkClass}>
                Ask me
              </a>
              <a href={site.github} className={linkClass}>
                GitHub
              </a>
            </div>
          </Tile>
        )}
      </Bento>
    </section>
  );
}
