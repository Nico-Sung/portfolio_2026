'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project, Theme } from '@/types';
import { projects } from '@/data/projects';
import Image from 'next/image';
import { GeometricShapes } from '@/components/ui/GeometricShapes';

interface ProjectsProps {
  theme: Theme;
  onProjectHover: (projectId: number | null) => void;
  onLinkHover: (hovering: boolean) => void;
}

export const Projects = ({ theme, onProjectHover, onLinkHover }: ProjectsProps) => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const handleProjectHover = (projectId: number | null) => {
    setHoveredProject(projectId);
    onProjectHover(projectId);
    onLinkHover(projectId !== null);
  };

  // Bento Grid brisé avec overlaps - layout organique
  const gridLayout = [
    { id: 1, area: 'project1', cols: 'span 2', rows: 'span 1', zIndex: 10, offset: { x: 0, y: 0 } },
    { id: 2, area: 'project2', cols: 'span 1', rows: 'span 2', zIndex: 5, offset: { x: -20, y: 40 } },
    { id: 3, area: 'project3', cols: 'span 1', rows: 'span 1', zIndex: 8, offset: { x: 15, y: -30 } },
    { id: 4, area: 'project4', cols: 'span 2', rows: 'span 1', zIndex: 6, offset: { x: 0, y: 20 } },
  ];

  // Variantes d'animation variées
  const animationVariants = [
    { delay: 0, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] },
    { delay: 0.1, ease: [0.68, -0.55, 0.27, 1.55] as [number, number, number, number] },
    { delay: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    { delay: 0.2, ease: [0.6, -0.28, 0.735, 0.045] as [number, number, number, number] },
  ];

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 lg:px-12 relative overflow-visible">
      <GeometricShapes theme={theme} variant="projects" />
      {/* Header brutaliste */}
      <div className={`flex items-end justify-between mb-12 md:mb-20 pb-4 brutal-border-b relative z-10`}>
        <h2 className={`text-xs font-mono ${theme.accent} text-mono-brutal`}>02 — TRAVAUX</h2>
        <span className={`hidden md:block text-xs ${theme.muted} font-mono`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
          (quelques trucs que j'ai faits)
        </span>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 auto-rows-fr relative z-10"
        style={{
          gridTemplateAreas: `
            "project1 project1 project2"
            "project3 project4 project4"
          `,
        }}
        onMouseLeave={() => handleProjectHover(null)}
      >
        {projects.map((project, index) => {
          const layout = gridLayout.find(l => l.id === project.id);
          const animVariant = animationVariants[index % animationVariants.length];
          const hoverScale = index % 2 === 0 ? 1.08 : 1.12;
          const hoverRotate = index % 3 === 0 ? 1 : index % 3 === 1 ? -1 : 0;
          
          return (
            <motion.div
              key={project.id}
              className="group relative cursor-none"
              style={{
                gridArea: layout?.area,
                zIndex: layout?.zIndex || 1,
                transform: layout?.offset ? `translate(${layout.offset.x}px, ${layout.offset.y}px)` : 'none',
              }}
              onMouseEnter={() => handleProjectHover(project.id)}
              onMouseLeave={() => onLinkHover(false)}
              initial={{ opacity: 0, y: 40, rotate: index % 2 === 0 ? -1 : 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ 
                delay: animVariant.delay, 
                duration: 0.7,
                ease: animVariant.ease,
              }}
            >
              <div className="relative w-full h-full min-h-[350px] md:min-h-[450px] brutal-border bg-[#050505] p-1">
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ 
                    scale: hoverScale,
                    rotate: hoverRotate,
                  }}
                  transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </motion.div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 brutal-border-t bg-[#050505]/80 backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className={`font-mono text-[10px] ${theme.accent} mb-1 block text-mono-brutal`}>
                        #{project.id}
                      </span>
                      <h3 
                        className="text-[#EAEAEA] font-black mb-1"
                        style={{
                          fontSize: index === 0 ? 'clamp(1.5rem, 4vw, 3rem)' : 'clamp(1.2rem, 3vw, 2.5rem)',
                          lineHeight: 1.1,
                          letterSpacing: '-0.03em',
                          fontFamily: 'var(--font-hk-grotesk-wide)',
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>
                    <motion.div
                      className={`${theme.accent}`}
                      initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                      whileHover={{ 
                        opacity: 1, 
                        scale: 1.2, 
                        rotate: 45,
                      }}
                      transition={{ duration: 0.3, ease: [0.68, -0.55, 0.27, 1.55] }}
                    >
                      <ArrowUpRight size={index === 0 ? 36 : 28} strokeWidth={2.5} />
                    </motion.div>
                  </div>
                  
                  <div className={`flex items-center gap-4 text-xs ${theme.muted} font-mono`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                    <span>{project.category}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
