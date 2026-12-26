import { site } from '@/lib/site';

const links = [
  { name: 'Work', href: '#work' },
  { name: 'Stack', href: '#stack' },
  { name: 'About', href: '#about' },
];

export function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 py-5 leading-[44px]">
      <a href="#home" className="text-[21px] font-extrabold tracking-tight">
        {site.name}
      </a>
      <nav aria-label="Main" className="flex flex-wrap gap-x-[clamp(18px,2.4vw,34px)] font-semibold">
        {links.map((link) => (
          <a key={link.name} href={link.href} className="transition-colors hover:text-primary">
            {link.name}
          </a>
        ))}
        <a href="#contact" className="text-primary transition-colors hover:text-foreground">
          Contact
        </a>
      </nav>
    </header>
  );
}
