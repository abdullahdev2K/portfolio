import * as React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';

const socials = [
  { href: 'https://github.com/abdullahdev2K', label: 'GitHub', Icon: FaGithub },
  { href: 'https://www.linkedin.com/in/devabdullah2k/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'mailto:abdullah2k.dev@gmail.com', label: 'Email', Icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-surface border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-foreground/70">
        <p className="text-sm">
          &copy; {year} Abdullah Irfan. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="p-2 rounded-full text-foreground/60 hover:text-primary transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
