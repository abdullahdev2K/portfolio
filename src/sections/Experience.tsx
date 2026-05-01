'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';

const experiences = [
  {
    role: 'Full Stack Engineer',
    company: 'AbizSol',
    period: '2025 — Present',
    description:
      'Frontend-focused engineer also contributing to backend systems — API development and integration. Building modern, responsive interfaces and connecting them to efficient backend services.',
    stack: ['React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB'],
  },
  {
    role: 'MERN Stack Certification',
    company: 'PNY Trainings — Arfa Karim Tower',
    period: '2024',
    description:
      'Completed comprehensive training in MongoDB, Express, React, and Node.js. Transitioned from WordPress development to modern full-stack engineering.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    role: 'WordPress Developer',
    company: 'Webzeto',
    period: '2023',
    description:
      'Built user-focused, performance-driven websites with WordPress. Gained foundational experience in web development and client-facing project delivery.',
    stack: ['WordPress', 'PHP', 'MySQL', 'JavaScript'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Experience" subtitle="Where I've worked" />

        <div className="relative max-w-3xl mx-auto mt-12">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.role + item.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                    isEven ? '' : 'md:[&>*:first-child]:col-start-2'
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 top-6 md:-translate-x-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                    <Briefcase size={14} className="text-primary" />
                  </div>

                  <div
                    className={`pl-16 md:pl-0 ${
                      isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'
                    }`}
                  >
                    <div className="bg-surface border border-border rounded-2xl p-6 md:p-7 hover:border-primary/50 cursor-pointer transition-colors shadow-sm">
                      <span className="inline-block text-xs font-semibold tracking-wider uppercase text-primary mb-2">
                        {item.period}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {item.role}
                      </h3>
                      <p className="text-foreground/60 font-medium mb-4">
                        {item.company}
                      </p>
                      <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <div
                        className={`flex flex-wrap gap-2 ${
                          isEven ? 'md:justify-end' : ''
                        }`}
                      >
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-semibold px-2.5 py-1 bg-background rounded-full text-foreground/70 border border-border tracking-wide uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
