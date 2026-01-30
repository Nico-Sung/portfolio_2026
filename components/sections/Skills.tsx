'use client';

import { motion } from 'framer-motion';
import { Theme } from '@/types';
import { skills } from '@/data/skills';

interface SkillsProps {
  theme: Theme;
  onLinkHover: (hovering: boolean) => void;
}

export const Skills = ({ theme, onLinkHover }: SkillsProps) => {
  return (
    <section className={`py-24 px-6 md:px-12 border-t ${theme.border}`}>
      <div className="flex items-end justify-between mb-16">
        <h2 className={`text-sm font-mono ${theme.accent}`}>04 — EXPERTISE & OUTILS</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {skills.map((skillGroup, i) => {
          const easings = [
            [0.34, 1.56, 0.64, 1] as [number, number, number, number],
            [0.68, -0.55, 0.27, 1.55] as [number, number, number, number],
            [0.16, 1, 0.3, 1] as [number, number, number, number],
          ];
          const delays = [0, 0.12, 0.08];
          const rotations = [-2, 1, -1.5];
          
          return (
          <motion.div
            key={i}
            className="group brutal-border p-6 bg-[#050505]"
            initial={{ opacity: 0, y: 30, rotate: rotations[i % rotations.length] }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ 
              delay: delays[i % delays.length],
              duration: 0.7,
              ease: easings[i % easings.length],
            }}
          >
            <h3 className={`text-xs font-bold tracking-widest mb-6 brutal-border-b pb-3 inline-block ${theme.accent} text-mono-brutal`}>
              {skillGroup.category}
            </h3>
            <div className="flex flex-col gap-2">
              {skillGroup.items.map((skill, j) => {
                const hoverX = j % 2 === 0 ? 12 : -8;
                const hoverRotate = j % 3 === 0 ? 1 : j % 3 === 1 ? -1 : 0.5;
                
                return (
                <motion.span
                  key={j}
                  className={`text-lg md:text-xl font-medium transition-all cursor-default ${theme.muted} hover:opacity-100`}
                  style={{ fontFamily: 'var(--font-geist-mono), monospace' }}
                  onMouseEnter={() => onLinkHover(true)}
                  onMouseLeave={() => onLinkHover(false)}
                  whileHover={{ 
                    x: hoverX,
                    rotate: hoverRotate,
                    color: '#CCFF00',
                  }}
                  transition={{ duration: 0.3, ease: [0.68, -0.55, 0.27, 1.55] }}
                >
                  {skill}
                </motion.span>
                );
              })}
            </div>
          </motion.div>
          );
        })}
      </div>
    </section>
  );
};
