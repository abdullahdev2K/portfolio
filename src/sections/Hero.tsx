import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Bento } from '@/components/Bento';
import { LocalTime } from '@/components/LocalTime';
import { Tile } from '@/components/Tile';

export function Hero() {
  return (
    <Bento id="home">
      <Tile className="relative col-span-2 min-h-[420px] overflow-hidden lg:col-span-1 lg:row-span-2">
        <Image
          src="/Abdullah_Irfan.jpeg"
          alt="Abdullah Irfan in a navy suit and teal tie"
          fill
          preload
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover object-[50%_45%] lg:object-[50%_70%]"
        />
      </Tile>

      <Tile
        as="section"
        glow
        className="col-span-2 flex flex-col justify-end p-[clamp(28px,3vw,40px)] lg:row-span-2"
      >
        <h1 className="mb-5 text-[clamp(58px,7.6vw,110px)] leading-[0.88] font-extrabold tracking-[-0.05em]">
          Abdullah
          <br />
          Irfan
        </h1>
        <p className="mb-7 max-w-[540px] text-pretty text-[23px] leading-[1.35] text-muted">
          Full stack engineer. I build React and Next.js interfaces, and the Node.js APIs that
          power them.
        </p>
        <a
          href="#work"
          className="self-start rounded-xl bg-foreground px-[26px] py-[13px] font-bold text-ink transition-colors hover:bg-primary"
        >
          See my work
        </a>
      </Tile>

      <Tile
        as="section"
        glow
        className="flex min-h-[190px] flex-col justify-between gap-5 p-5 lg:p-7"
      >
        <h2 className="font-medium text-muted">Lahore, Pakistan</h2>
        <div>
          <p className="text-[clamp(42px,4.2vw,60px)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
            <LocalTime />
          </p>
          <p className="mt-2 text-muted">My local time</p>
        </div>
      </Tile>

      <Tile
        as="a"
        href="#contact"
        className="on-light flex min-h-[190px] flex-col justify-between gap-5 bg-primary p-5 text-ink lg:p-7"
      >
        <ArrowUpRight size={44} strokeWidth={2.2} aria-hidden className="-mt-1 -mr-1 self-end" />
        <span className="text-[clamp(24px,2.2vw,32px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
          Open to work.
          <br />
          Say hello
        </span>
      </Tile>
    </Bento>
  );
}
