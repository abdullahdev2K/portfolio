'use client';

import { motion } from 'framer-motion';
import { Hammer } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Featured Projects" subtitle="Some of my recent work" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto mt-12"
        >
          <div className="bg-surface border border-border rounded-3xl p-12 md:p-16 text-center shadow-sm">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary mb-6">
              <Hammer size={36} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Projects coming soon
            </h3>
            <p className="text-foreground/70 max-w-md mx-auto leading-relaxed">
              I&apos;m putting together a curated showcase of recent work. In the meantime,
              feel free to explore my GitHub or reach out directly to discuss a collaboration.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Showcase in progress
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
