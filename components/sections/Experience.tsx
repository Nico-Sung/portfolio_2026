'use client';

import { motion } from 'framer-motion';
import { Theme, Experience as ExperienceType } from '@/types';
import { experiences } from '@/data/experiences';

interface ExperienceProps {
  theme: Theme;
  onLinkHover: (hovering: boolean) => void;
}

export const Experience = ({ theme, onLinkHover }: ExperienceProps) => {
  return (
    <section className={`py-24 px-6 md:px-12 border-t ${theme.border} ${theme.footerBg} transition-colors duration-500`}>
      <div className="flex items-end justify-between mb-16">
        <h2 className={`text-sm font-mono ${theme.accent}`}>03 — PARCOURS</h2>
      </div>
      <div className="flex flex-col gap-0">
        {experiences.map((exp, i) => {
          const easings = [
            [0.34, 1.56, 0.64, 1] as [number, number, number, number], // Bounce
            [0.68, -0.55, 0.27, 1.55] as [number, number, number, number], // Elastic
            [0.16, 1, 0.3, 1] as [number, number, number, number], // Ease out
            [0.6, -0.28, 0.735, 0.045] as [number, number, number, number], // Ease in
          ];
          const delays = [0, 0.08, 0.15, 0.12];
          const directions = [-20, 20, -15, 15];
          
          return (
          <motion.div
            key={i}
            className={`group flex flex-col md:flex-row md:items-center justify-between py-6 md:py-8 border-b ${theme.border} brutal-border-b cursor-none`}
            onMouseEnter={() => onLinkHover(true)}
            onMouseLeave={() => onLinkHover(false)}
            initial={{ opacity: 0, x: directions[i % directions.length], y: i % 2 === 0 ? -10 : 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ 
              delay: delays[i % delays.length],
              duration: 0.6 + (i * 0.1),
              ease: easings[i % easings.length],
            }}
          >
            <div className="flex items-center gap-4">
              <span className={`w-2 h-2 rounded-full ${theme.accentBg} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <span className={`text-3xl md:text-4xl font-bold transition-colors ${theme.text}`}>{exp.company}</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:gap-12 mt-2 md:mt-0 pl-6 md:pl-0">
              <motion.span
                className={`text-lg font-light transition-all group-hover:opacity-100`}
                style={{
                  opacity: 0.6,
                }}
                whileHover={{
                  opacity: 1,
                  color: theme.accent.includes('ccff00') ? '#ccff00' : '#0033ff',
                }}
              >
                {exp.role}
              </motion.span>
              <span className={`font-mono text-sm ${theme.muted} group-hover:opacity-80 transition-opacity w-32 text-right`}>{exp.year}</span>
            </div>
          </motion.div>
          );
        })}
      </div>
    </section>
  );
};
