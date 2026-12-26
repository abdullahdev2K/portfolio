import { Bento, SectionTitle } from '@/components/Bento';
import { SkillsGlobe } from '@/components/SkillsGlobe';
import { Tile } from '@/components/Tile';
import { stack } from '@/lib/site';

const skills = Object.values(stack).flat();

function StackTile({ name }: { name: keyof typeof stack }) {
  return (
    <Tile
      as="section"
      glow
      className="flex min-h-[190px] flex-col justify-between gap-5 p-5 lg:p-7"
    >
      <h3 className="font-medium text-muted">{name}</h3>
      <p className="text-[clamp(21px,1.75vw,25px)] leading-[1.22] font-bold tracking-[-0.02em]">
        {stack[name].map((skill) => skill.replace(' ', '\u00a0')).join(', ')}
      </p>
    </Tile>
  );
}

export function Stack() {
  return (
    <section id="stack" className="pt-[clamp(72px,8vw,120px)]">
      <SectionTitle>What I build with</SectionTitle>
      <Bento>
        <StackTile name="Interface" />
        <Tile
          glow
          className="relative order-first col-span-2 min-h-[360px] lg:order-none lg:row-span-2 lg:min-h-[460px]"
        >
          <SkillsGlobe skills={skills} />
        </Tile>
        <StackTile name="Server" />
        <StackTile name="Data" />
        <StackTile name="Workflow" />
      </Bento>
    </section>
  );
}
