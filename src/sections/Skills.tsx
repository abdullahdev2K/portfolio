'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiWordpress,
  SiGit,
  SiPhp,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiUbuntu,
  SiPostman,
  SiSlack,
  SiZoom,
  SiClickup,
  SiOpenai,
  SiClaude,
} from 'react-icons/si';
import { FaGithub, FaWindows } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import { SectionTitle } from '@/components/ui/SectionTitle';

type Skill = { name: string; Icon: IconType };

const techStack: Skill[] = [
  { name: 'React', Icon: SiReact },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'Express', Icon: SiExpress },
  { name: 'WordPress', Icon: SiWordpress },
  { name: 'PHP', Icon: SiPhp },
  { name: 'PostgreSQL', Icon: SiPostgresql },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Git', Icon: SiGit },
  { name: 'GitHub', Icon: FaGithub },
];

const tools: Skill[] = [
  { name: 'Ubuntu', Icon: SiUbuntu },
  { name: 'Windows', Icon: FaWindows },
  { name: 'VS Code', Icon: VscVscode },
  { name: 'Postman', Icon: SiPostman },
  { name: 'Slack', Icon: SiSlack },
  { name: 'Zoom', Icon: SiZoom },
  { name: 'ClickUp', Icon: SiClickup },
  { name: 'Claude', Icon: SiClaude },
  { name: 'ChatGPT', Icon: SiOpenai },
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const { name, Icon } = skill;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-surface border border-border shadow-[0_0_30px_-15px_rgba(255,180,0,0.45)] hover:border-primary/60 hover:shadow-[0_0_30px_-5px_rgba(255,180,0,0.55)] cursor-pointer transition-all duration-300"
    >
      <Icon className="h-9 w-9 text-foreground/85 group-hover:text-primary transition-colors" />
      <span className="text-xs font-medium text-foreground/70 text-center">
        {name}
      </span>
    </motion.div>
  );
}

function SkillGroup({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div>
      <h3 className="text-center text-sm font-semibold tracking-widest uppercase text-foreground/60 mb-8">
        {title}
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
        {skills.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="My Skills" subtitle="What I work with" />

        <div className="space-y-16 mt-12">
          <SkillGroup title="Tech Stack" skills={techStack} />
          <SkillGroup title="Tools" skills={tools} />
        </div>
      </div>
    </section>
  );
}
