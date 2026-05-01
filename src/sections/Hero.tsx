'use client';

import { motion, type Variants } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Button } from '@/components/ui/Button';

const socials = [
  { href: 'https://github.com/abdullahdev2K', label: 'GitHub', Icon: FaGithub },
  { href: 'https://www.linkedin.com/in/devabdullah2k/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'mailto:abdullah2k.dev@gmail.com', label: 'Email', Icon: Mail },
];

const NAME = 'Abdullah Irfan';

const nameContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.25 },
  },
};

const nameLetter: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export function Hero() {
  return (
    <section id="home" className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-20 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-4 text-sm sm:text-base">
            Available for work — Lahore, Pakistan
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-6 tracking-tight">
            I&apos;m{' '}
            <motion.span
              className="text-primary inline-block"
              variants={nameContainer}
              initial="hidden"
              animate="visible"
              aria-label={NAME}
            >
              {NAME.split('').map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  variants={nameLetter}
                  className="inline-block"
                  aria-hidden
                >
                  {char === ' ' ? ' ' : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>
          <h3 className="text-2xl md:text-4xl text-foreground/80 font-medium mb-8">
            Full Stack Engineer
          </h3>
          <p className="max-w-2xl mx-auto text-foreground/60 mb-10 text-lg md:text-xl leading-relaxed">
            Full-stack engineer focused on building modern, scalable web applications.
            I work primarily in React, Next.js, and Node.js — crafting clean, responsive
            interfaces and the APIs that power them.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
            <Button size="lg" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </Button>
          </div>
          <div className="flex items-center justify-center gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="p-3 rounded-full border border-border text-foreground/70 hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
