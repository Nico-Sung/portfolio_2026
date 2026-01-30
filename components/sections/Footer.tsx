'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Theme } from '@/types';
import { GeometricShapes } from '@/components/ui/GeometricShapes';

interface FooterProps {
  theme: Theme;
  onLinkHover: (hovering: boolean) => void;
}

export const Footer = ({ theme, onLinkHover }: FooterProps) => {
  const socialIcons = [Github, Linkedin, Mail];
  const [isHoveringTitle, setIsHoveringTitle] = useState(false);
  const [isHoveringEmail, setIsHoveringEmail] = useState(false);

  return (
    <footer className={`px-4 md:px-8 lg:px-12 py-20 md:py-24 ${theme.footerBg} mt-12 relative overflow-hidden brutal-border-t`}>
      <GeometricShapes theme={theme} variant="footer" />
      <div className="grid md:grid-cols-2 gap-12 relative z-10">
        <div>
          <motion.h2
            className={`text-5xl md:text-7xl font-black tracking-tighter mb-8 cursor-none ${isHoveringTitle ? theme.accent : ''}`}
            style={{ fontFamily: 'var(--font-hk-grotesk-wide)' }}
            onMouseEnter={() => {
              setIsHoveringTitle(true);
              onLinkHover(true);
            }}
            onMouseLeave={() => {
              setIsHoveringTitle(false);
              onLinkHover(false);
            }}
            whileHover={{ 
              scale: 1.08,
              rotate: -1,
            }}
            transition={{ duration: 0.3, ease: [0.68, -0.55, 0.27, 1.55] }}
          >
            LET'S TALK
          </motion.h2>
          <a
            href="mailto:hello@alexandre.design"
            className={`text-xl md:text-2xl brutal-border-b pb-2 transition-colors ${isHoveringEmail ? theme.accent : ''}`}
            style={{ fontFamily: 'var(--font-geist-mono), monospace' }}
            onMouseEnter={() => {
              setIsHoveringEmail(true);
              onLinkHover(true);
            }}
            onMouseLeave={() => {
              setIsHoveringEmail(false);
              onLinkHover(false);
            }}
          >
            hello@alexandre.design
          </a>
        </div>
        <div className="flex flex-col justify-end items-start md:items-end gap-6">
          <div className="flex gap-6">
            {socialIcons.map((Icon, i) => {
              const rotations = [12, -8, 15];
              const scales = [1.15, 1.2, 1.1];
              
              return (
              <motion.a
                key={i}
                href="#"
                className={`p-4 brutal-border transition-all cursor-none bg-[#050505]`}
                onMouseEnter={() => onLinkHover(true)}
                onMouseLeave={() => onLinkHover(false)}
                whileHover={{
                  scale: scales[i % scales.length],
                  rotate: rotations[i % rotations.length],
                  backgroundColor: '#CCFF00',
                  color: '#050505',
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <Icon size={24} />
              </motion.a>
              );
            })}
          </div>
          <p className={`opacity-30 text-xs mt-8 ${theme.text} font-mono`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
            © 2024 — Fait avec du café et de la frustration
          </p>
        </div>
      </div>
    </footer>
  );
};
