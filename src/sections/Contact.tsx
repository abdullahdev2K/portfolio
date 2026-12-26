import { Bento } from '@/components/Bento';
import { ContactForm } from '@/components/ContactForm';
import { Tile } from '@/components/Tile';
import { site } from '@/lib/site';

const linkClass = 'underline underline-offset-4 hover:no-underline';

export function Contact() {
  return (
    <section id="contact" className="pt-[clamp(72px,8vw,120px)]">
      <Bento>
        <Tile className="on-light col-span-2 flex flex-col justify-between gap-10 bg-primary p-[clamp(28px,3vw,40px)] text-ink">
          <h2 className="text-[clamp(48px,6.2vw,88px)] leading-[0.92] font-extrabold tracking-[-0.05em]">
            Let&rsquo;s build something
          </h2>
          <div className="flex flex-col items-start text-xl leading-[44px] font-bold">
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
            <a href={`tel:${site.phone.replaceAll(' ', '')}`} className={linkClass}>
              {site.phone}
            </a>
            <div className="flex gap-6">
              <a href={site.github} className={linkClass}>
                GitHub
              </a>
              <a href={site.linkedin} className={linkClass}>
                LinkedIn
              </a>
            </div>
          </div>
        </Tile>

        {/* Not a Tile: tilting would get in the way of typing. */}
        <div className="col-span-2 rounded-[22px] bg-surface p-[clamp(28px,3vw,40px)]">
          <ContactForm />
        </div>
      </Bento>
    </section>
  );
}
