'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';

const stats = [
  { label: 'Experience', value: '2 Years' },
  { label: 'Languages', value: 'English, Urdu' },
  { label: 'Location', value: 'Lahore, Pakistan' },
  { label: 'Availability', value: 'Open to work' },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="About Me" subtitle="Get to know me" />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="aspect-[4/5] relative rounded-3xl overflow-hidden bg-surface border border-border shadow-xl"
          >
            <Image
              src="/Abdullah_Irfan.jpeg"
              alt="Abdullah Irfan"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl m-4 pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-foreground mb-6">Who am I?</h3>
            <div className="text-foreground/70 mb-8 leading-relaxed text-lg space-y-4">
              <p>
                I&apos;m a Full Stack Engineer with a strong focus on building modern,
                scalable web applications. I started my journey in 2023 as a WordPress
                developer, then transitioned into full-stack development in 2024 after
                completing specialized MERN stack training.
              </p>
              <p>
                Since 2025 I&apos;ve been at <span className="text-foreground font-medium">AbizSol</span>,
                primarily focused on frontend while also contributing to backend systems —
                API development and integration. My core stack is React, Next.js, Node.js,
                and Express, with PostgreSQL, MySQL, and MongoDB on the data side.
              </p>
              <p>
                I care about clean, maintainable code, intuitive user experiences, and
                continuously evolving as a developer. Always open to interesting opportunities
                and collaborations.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col border-l-2 border-primary pl-4">
                  <span className="text-sm text-foreground/50 uppercase tracking-wider mb-1">
                    {stat.label}
                  </span>
                  <span className="font-bold text-xl text-foreground">{stat.value}</span>
                </div>
              ))}
            </div>
            <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <Mail className="mr-2 h-5 w-5" /> Get In Touch
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
