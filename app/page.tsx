'use client';

import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/hooks/useTheme';
import { useCursor } from '@/hooks/useCursor';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { getTheme } from '@/lib/theme';

gsap.registerPlugin(ScrollTrigger);
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ProjectPreview } from '@/components/ui/ProjectPreview';
import { Marquee } from '@/components/ui/Marquee';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { AnimatedBlobs } from '@/components/ui/AnimatedBlobs';
import { Navigation } from '@/components/sections/Navigation';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { HorizontalScroll } from '@/components/ui/HorizontalScroll';
import { Skills } from '@/components/sections/Skills';
import { Footer } from '@/components/sections/Footer';
import { projects } from '@/data/projects';

export default function Home() {
  const { isDark, toggleTheme } = useTheme();
  const { cursorPosition, isHoveringLink, setIsHoveringLink } = useCursor();
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Initialiser le scroll fluide Lenis - DÉSACTIVÉ TEMPORAIREMENT POUR TESTER LE SCROLL HORIZONTAL
  // useSmoothScroll();
  
  const theme = getTheme();
  const currentProject = hoveredProject ? projects.find(p => p.id === hoveredProject) : undefined;

  // Animer les formes dans le scroll horizontal étape par étape
  useEffect(() => {
    if (isLoading) return;

    const timeoutId = setTimeout(() => {
      const shapes = document.querySelectorAll('[class*="process-shape"]');
      const horizontalWrapper = document.querySelector('.horizontal-scroll-wrapper');
      const horizontalContainer = document.querySelector('.horizontal-scroll-container');
      
      if (!horizontalWrapper || !horizontalContainer || shapes.length === 0) return;

      const sectionWidth = window.innerWidth;
      const totalSections = 4;

      // Animer chaque forme selon la progression du scroll horizontal
      shapes.forEach((shape, index) => {
        const shapeElement = shape as HTMLElement;
        const sectionIndex = Math.floor(index / 2); // 2 formes par section (0-1, 2-3, 4-5, 6-7)
        const shapeInSection = index % 2;

        // Animation initiale
        gsap.set(shapeElement, {
          opacity: 0,
          scale: 0.3,
          rotation: shapeInSection === 0 ? -90 : 90,
        });

        // Créer un ScrollTrigger pour cette forme
        ScrollTrigger.create({
          trigger: horizontalWrapper,
          start: 'top top',
          end: () => `+=${sectionWidth * (totalSections - 1)}`,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress; // 0 à 1 sur toute la durée
            const currentSection = Math.floor(progress * (totalSections - 1));
            
            // Calculer la progression locale dans la section actuelle
            const sectionProgress = (progress * (totalSections - 1)) % 1;
            
            // Si on est dans la section de cette forme
            if (currentSection === sectionIndex) {
              // Animation d'entrée fluide avec easing personnalisé
              const enterProgress = gsap.utils.clamp(0, 1, sectionProgress * 2); // Entrée sur la première moitié
              // Easing out (démarrage rapide, fin lente)
              const easeProgress = 1 - Math.pow(1 - enterProgress, 3);
              
              // Opacité : apparaît progressivement
              const opacity = gsap.utils.mapRange(0, 1, 0, 0.05, easeProgress);
              
              // Scale : grandit avec un effet élastique
              const scale = gsap.utils.mapRange(0, 1, 0.3, 1, easeProgress);
              
              // Rotation : rotation fluide
              const baseRotation = shapeInSection === 0 ? -90 : 90;
              const targetRotation = shapeInSection === 0 ? -45 : 0;
              const rotation = gsap.utils.mapRange(0, 1, baseRotation, targetRotation, easeProgress);
              
              // Position : mouvement organique subtil
              const x = Math.sin(easeProgress * Math.PI) * 20;
              const y = Math.cos(easeProgress * Math.PI * 0.7) * 15;

              gsap.set(shapeElement, {
                opacity: opacity,
                scale: scale,
                rotation: rotation,
                x: x,
                y: y,
              });
            } else if (currentSection < sectionIndex) {
              // Avant la section - invisible
              gsap.set(shapeElement, {
                opacity: 0,
                scale: 0.3,
              });
            } else {
              // Après la section - reste visible mais réduit
              const exitProgress = gsap.utils.clamp(0, 1, (sectionProgress - 0.5) * 2);
              gsap.set(shapeElement, {
                opacity: 0.05 * (1 - exitProgress),
                scale: 1 - (exitProgress * 0.2),
              });
            }
          },
        });
      });
    }, 200);

    return () => {
      clearTimeout(timeoutId);
      ScrollTrigger.getAll().forEach(trigger => {
        const triggerElement = trigger.vars.trigger as Element;
        if (triggerElement?.classList?.contains('horizontal-scroll-wrapper')) {
          trigger.kill();
        }
      });
    };
  }, [isLoading]);

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans ${theme.selection} cursor-none overflow-hidden transition-colors duration-700 ease-in-out relative`}>
          {/* Blobs animés en arrière-plan */}
          <AnimatedBlobs />
          
          {/* Overlay de texture grain */}
          <NoiseOverlay />
          
          {/* Curseur personnalisé */}
          <CustomCursor 
            cursorPosition={cursorPosition} 
            isHovering={isHoveringLink || hoveredProject !== null}
            cursorType={hoveredProject ? 'project' : isHoveringLink ? 'link' : 'default'}
          />
          
          {/* Prévisualisation de projet au survol */}
          <ProjectPreview
            hoveredProject={hoveredProject}
            cursorPosition={cursorPosition}
            project={currentProject}
            theme={theme}
          />

          {/* Navigation */}
          <Navigation
            isDark={isDark}
            toggleTheme={toggleTheme}
            onLinkHover={setIsHoveringLink}
          />

          {/* Contenu principal */}
          <div className="relative z-10">
            <Hero theme={theme} />

            <Marquee text="Disponible pour de nouveaux projets en 2024 - Let's work together" theme={theme} />

            <About theme={theme} />

            {/* Section Process - Workflow créatif */}
            <HorizontalScroll
              items={[
                {
                  id: 1,
                  title: 'Discovery',
                  content: (
                    <div className={`w-full h-full flex items-center justify-center ${theme.bg} relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-5">
                        <div className="process-shape-1 absolute top-20 left-20 w-64 h-64 border-2 border-[#CCFF00] rotate-45" />
                        <div className="process-shape-2 absolute bottom-20 right-20 w-48 h-48 border-2 border-[#CCFF00] rounded-full" />
                      </div>
                      <div className="relative z-10 text-center px-8 max-w-4xl">
                        <div className={`font-mono text-sm ${theme.accent} mb-8 inline-block brutal-border px-6 py-3 ${theme.bg}`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          ÉTAPE 01
                        </div>
                        <h2 
                          className={`text-8xl md:text-[10rem] font-black mb-12 ${theme.accent} leading-none`}
                          style={{ 
                            fontFamily: 'var(--font-hk-grotesk-wide)',
                            letterSpacing: '-0.05em',
                          }}
                        >
                          DISCOVERY
                        </h2>
                        <p className={`text-xl md:text-2xl ${theme.muted} mb-8 leading-relaxed max-w-2xl mx-auto`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          On commence par comprendre. Votre vision, vos objectifs, votre public. 
                          <br />
                          <span className={theme.accent}>Questions, recherches, explorations.</span>
                        </p>
                        <div className="flex items-center justify-center gap-4 mt-12">
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Brief</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Research</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Audit</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 2,
                  title: 'Design',
                  content: (
                    <div className={`w-full h-full flex items-center justify-center ${theme.bg} relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-5">
                        <div className="process-shape-3 absolute top-32 right-32 w-72 h-72 border-3 border-[#CCFF00] rounded-full" />
                        <div className="process-shape-4 absolute bottom-32 left-32 w-56 h-56 border-3 border-[#CCFF00] rotate-12" />
                      </div>
                      <div className="relative z-10 text-center px-8 max-w-4xl">
                        <div className={`font-mono text-sm ${theme.accent} mb-8 inline-block brutal-border px-6 py-3 ${theme.bg}`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          ÉTAPE 02
                        </div>
                        <h2 
                          className={`text-8xl md:text-[10rem] font-black mb-12 ${theme.accent} leading-none`}
                          style={{ 
                            fontFamily: 'var(--font-hk-grotesk-wide)',
                            letterSpacing: '-0.05em',
                          }}
                        >
                          DESIGN
                        </h2>
                        <p className={`text-xl md:text-2xl ${theme.muted} mb-8 leading-relaxed max-w-2xl mx-auto`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          C'est là que ça devient intéressant. Wireframes, prototypes, itérations.
                          <br />
                          <span className={theme.accent}>Beaucoup de café, quelques bugs.</span>
                        </p>
                        <div className="flex items-center justify-center gap-4 mt-12">
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Wireframes</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Prototype</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">UI/UX</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 3,
                  title: 'Development',
                  content: (
                    <div className={`w-full h-full flex items-center justify-center ${theme.bg} relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-5">
                        <div className="process-shape-5 absolute top-40 left-40 w-80 h-80 border-2 border-[#CCFF00]" />
                        <div className="process-shape-6 absolute bottom-40 right-40 w-40 h-40 border-2 border-[#CCFF00] rounded-full" />
                      </div>
                      <div className="relative z-10 text-center px-8 max-w-4xl">
                        <div className={`font-mono text-sm ${theme.accent} mb-8 inline-block brutal-border px-6 py-3 ${theme.bg}`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          ÉTAPE 03
                        </div>
                        <h2 
                          className={`text-8xl md:text-[10rem] font-black mb-12 ${theme.accent} leading-none`}
                          style={{ 
                            fontFamily: 'var(--font-hk-grotesk-wide)',
                            letterSpacing: '-0.05em',
                          }}
                        >
                          BUILD
                        </h2>
                        <p className={`text-xl md:text-2xl ${theme.muted} mb-8 leading-relaxed max-w-2xl mx-auto`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          Le code prend vie. React, TypeScript, animations, optimisations.
                          <br />
                          <span className={theme.accent}>Parfois ça marche du premier coup. (Rarement)</span>
                        </p>
                        <div className="flex items-center justify-center gap-4 mt-12">
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">React</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">TypeScript</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">GSAP</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 4,
                  title: 'Launch',
                  content: (
                    <div className={`w-full h-full flex items-center justify-center ${theme.bg} relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-5">
                        <div className="process-shape-7 absolute top-24 right-24 w-96 h-96 border-3 border-[#CCFF00] rotate-45" />
                        <div className="process-shape-8 absolute bottom-24 left-24 w-32 h-32 border-3 border-[#CCFF00] rounded-full" />
                      </div>
                      <div className="relative z-10 text-center px-8 max-w-4xl">
                        <div className={`font-mono text-sm ${theme.accent} mb-8 inline-block brutal-border px-6 py-3 ${theme.bg}`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          ÉTAPE 04
                        </div>
                        <h2 
                          className={`text-8xl md:text-[10rem] font-black mb-12 ${theme.accent} leading-none`}
                          style={{ 
                            fontFamily: 'var(--font-hk-grotesk-wide)',
                            letterSpacing: '-0.05em',
                          }}
                        >
                          LAUNCH
                        </h2>
                        <p className={`text-xl md:text-2xl ${theme.muted} mb-8 leading-relaxed max-w-2xl mx-auto`} style={{ fontFamily: 'var(--font-geist-mono), monospace' }}>
                          On met en ligne. Tests, ajustements, monitoring.
                          <br />
                          <span className={theme.accent}>Et on recommence pour le prochain projet.</span>
                        </p>
                        <div className="flex items-center justify-center gap-4 mt-12">
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Deploy</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Test</span>
                          </div>
                          <div className={`brutal-border px-6 py-3 ${theme.bg} ${theme.text}`}>
                            <span className="font-mono text-sm">Iterate</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                },
              ]}
              theme={theme}
            />

            <Projects
              theme={theme}
              onProjectHover={setHoveredProject}
              onLinkHover={setIsHoveringLink}
            />

            <Experience theme={theme} onLinkHover={setIsHoveringLink} />

            <Skills theme={theme} onLinkHover={setIsHoveringLink} />

            <Footer theme={theme} onLinkHover={setIsHoveringLink} />
          </div>
        </div>
      )}
    </>
  );
}
