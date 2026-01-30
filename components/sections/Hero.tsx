'use client';

import { motion } from 'framer-motion';
import { MoveDown } from 'lucide-react';
import { Theme } from '@/types';
import { GeometricShapes } from '@/components/ui/GeometricShapes';

interface HeroProps {
  theme: Theme;
}

export const Hero = ({ theme }: HeroProps) => {
  // Variantes d'animation variées et organiques
  const variants = [
    {
      hidden: { y: 120, opacity: 0, rotateX: -15 },
      visible: {
        y: 0,
        opacity: 1,
        rotateX: 0,
        transition: {
          duration: 0.9,
          ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number], // Bounce
        },
      },
    },
    {
      hidden: { y: 100, opacity: 0, scale: 0.8 },
      visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
      },
    },
    {
      hidden: { y: 80, opacity: 0, x: -20 },
      visible: {
        y: 0,
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.85,
          ease: [0.68, -0.55, 0.27, 1.55] as [number, number, number, number], // Elastic
        },
      },
    },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center px-4 md:px-8 lg:px-12 pt-24 relative overflow-hidden">
      <GeometricShapes theme={theme} variant="hero" />
      <div className="max-w-[98vw] relative z-10">
        <motion.h1
          className="relative"
          initial="hidden"
          animate="visible"
          transition={{
            staggerChildren: 0.15,
            delayChildren: 0.2,
          }}
        >
          <motion.span
            className="block mix-blend-difference text-[#EAEAEA] font-black"
            style={{
              fontSize: 'clamp(5rem, 18vw, 14rem)',
              lineHeight: 0.82,
              letterSpacing: '-0.08em',
              fontFamily: 'var(--font-hk-grotesk-wide)',
            }}
            variants={variants[0]}
          >
            CRÉATIF
          </motion.span>
          <motion.span
            className={`block ${theme.accent} font-black`}
            style={{
              fontSize: 'clamp(4.5rem, 16vw, 12rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.06em',
              fontFamily: 'var(--font-hk-grotesk-wide)',
              marginTop: '-0.1em',
            }}
            variants={variants[1]}
          >
            DEVELOPER
          </motion.span>
          <motion.span
            className="block text-stroke-white font-black"
            style={{
              fontSize: 'clamp(4rem, 14vw, 10rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-hk-grotesk-wide)',
              marginTop: '-0.15em',
            }}
            variants={variants[2]}
          >
            & DESIGNER
          </motion.span>
        </motion.h1>
      </div>

      <motion.div
        className="flex flex-col md:flex-row justify-between items-start md:items-end mt-16 md:mt-24 pb-12 gap-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-xl">
          <p className={`text-lg md:text-2xl font-normal ${theme.muted} leading-relaxed`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
            Paris. Je fais des sites web{' '}
            <span className={`${theme.accent} font-semibold`}>qui déchirent</span>.
            <br />
            <span className="text-sm md:text-base opacity-50">(parfois ça bug, c'est normal)</span>
          </p>
        </div>
        <motion.div
          className={`hidden md:block ${theme.muted}`}
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 2.5, 
            repeat: Infinity, 
            ease: 'easeInOut',
            delay: 1.2,
          }}
        >
          <MoveDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
};
