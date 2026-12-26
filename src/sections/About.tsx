import { Bento, SectionTitle } from '@/components/Bento';
import { Tile } from '@/components/Tile';

const earlier = [
  { year: '2024', role: 'MERN Stack Certification', place: 'PNY Trainings' },
  { year: '2023', role: 'WordPress Developer', place: 'Webzeto' },
];

export function About() {
  return (
    <section id="about" className="pt-[clamp(72px,8vw,120px)]">
      <SectionTitle>How I got here</SectionTitle>
      <Bento>
        <Tile
          as="section"
          glow
          className="col-span-2 flex flex-col justify-between gap-8 p-[clamp(28px,3vw,40px)] lg:row-span-2"
        >
          <p className="text-[clamp(25px,2.5vw,35px)] leading-[1.2] font-bold tracking-[-0.025em]">
            I started out making WordPress sites, then went looking for what was happening
            underneath them.
          </p>
          <p className="max-w-[520px] text-muted">
            Today I work mainly on the frontend, and also on API development and integration. I
            care about clean, maintainable code and interfaces that make sense the first time you
            use them. I speak English and Urdu.
          </p>
        </Tile>

        <Tile
          as="section"
          className="col-span-2 flex min-h-[190px] flex-col justify-between gap-5 bg-foreground p-7 text-ink"
        >
          <p className="font-medium text-ink-muted">2025 to now</p>
          <div>
            <h3 className="text-[clamp(28px,2.9vw,40px)] leading-[1.05] font-extrabold tracking-[-0.035em]">
              Full Stack Engineer at AbizSol
            </h3>
            <p className="mt-2.5 text-ink-muted">
              Responsive interfaces, connected to the backend services behind them.
            </p>
          </div>
        </Tile>

        {earlier.map((job) => (
          <Tile
            key={job.role}
            as="section"
            glow
            className="flex min-h-[190px] flex-col justify-between gap-5 p-5 lg:p-7"
          >
            <p className="font-medium text-muted">{job.year}</p>
            <div>
              <h3 className="text-[23px] leading-[1.12] font-extrabold tracking-[-0.02em]">
                {job.role}
              </h3>
              <p className="mt-1.5 text-muted">{job.place}</p>
            </div>
          </Tile>
        ))}
      </Bento>
    </section>
  );
}
