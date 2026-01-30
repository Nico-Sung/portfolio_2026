'use client';

import { motion } from 'framer-motion';
import { Theme } from '@/types';
import { GeometricShapes } from '@/components/ui/GeometricShapes';

interface AboutProps {
  theme: Theme;
}

export const About = ({ theme }: AboutProps) => {
  return (
    <section className={`py-20 md:py-32 px-4 md:px-8 lg:px-12 relative overflow-hidden`}>
      <GeometricShapes theme={theme} variant="about" />
      {/* Border brutaliste */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] ${theme.accentBg} z-10`} />
      
      <div className="flex flex-col md:flex-row items-start gap-8 md:gap-16 relative z-10">
        {/* Label avec overlap */}
        <motion.div 
          className="md:w-1/5 md:sticky md:top-32 brutal-border p-4 bg-[#050505] overlap-element"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2 className={`text-xs font-mono ${theme.accent} mb-2 text-mono-brutal`}>01 — À PROPOS</h2>
          <div className="text-[10px] text-[#EAEAEA]/40 font-mono mt-2">
            (moi, en vrai)
          </div>
        </motion.div>

        <div className="md:w-4/5 flex flex-col gap-8 md:gap-16">
          {/* Texte principal avec typographie variée */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <p 
              className="text-2xl md:text-4xl lg:text-5xl font-black leading-[1.1] mb-6"
              style={{ fontFamily: 'var(--font-hk-grotesk-wide)' }}
            >
              Je fais des trucs sur internet.
              <br />
              <span className={`${theme.accent} text-3xl md:text-5xl lg:text-6xl`}>Parfois ça marche</span>
              <span className="text-[#EAEAEA]/30 text-xl md:text-3xl">, parfois non.</span>
            </p>
          </motion.div>

          {/* Contenu en colonnes avec overlaps */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-12 relative">
            <motion.div
              className="brutal-border p-6 bg-[#050505] overlap-element"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            >
              <p className={`text-base md:text-lg ${theme.muted} leading-relaxed`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                J'ai commencé il y a quelques années parce que je trouvais les sites moches. Maintenant je fais des sites (parfois moches aussi, mais au moins c'est voulu).
              </p>
              <div className="mt-4 text-xs text-[#EAEAEA]/30 font-mono">
                → React, TypeScript, Framer Motion
              </div>
            </motion.div>

            <motion.div
              className="brutal-border p-6 bg-[#050505] overlap-element-behind md:mt-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.68, -0.55, 0.27, 1.55] }}
            >
              <p className={`text-base md:text-lg ${theme.muted} leading-relaxed`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                J'aime quand les choses bougent, quand ça surprend, quand c'est pas lisse. Le web devrait être plus fun, moins corporate.
              </p>
              <div className="mt-4 text-xs text-[#CCFF00] font-mono">
                → Disponible pour projets cool
              </div>
            </motion.div>
          </div>

          {/* Note manuscrite style */}
          <motion.div
            className="brutal-border-accent p-4 bg-[#CCFF00] text-[#050505] max-w-md"
            initial={{ opacity: 0, rotate: -2 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5, ease: 'easeOut' }}
          >
            <p className="text-sm font-bold" style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
              PS: Si tu veux qu'on bosse ensemble, hésite pas. Je réponds (presque) toujours.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
