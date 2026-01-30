'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Theme } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalScrollItem {
  id: number;
  title?: string;
  image?: string;
  content?: React.ReactNode;
}

interface HorizontalScrollProps {
  items: HorizontalScrollItem[];
  theme: Theme;
  className?: string;
}

export const HorizontalScroll = ({ items, theme, className = '' }: HorizontalScrollProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!wrapperRef.current || !containerRef.current || items.length === 0) return;

    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    const sections = container.children;

    if (sections.length === 0) return;

    let animation: gsap.core.Tween | null = null;
    let scrollTrigger: ScrollTrigger | null = null;

    // Fonction d'initialisation
    const initScroll = () => {
      // Nettoyer les instances précédentes
      if (scrollTrigger) {
        scrollTrigger.kill();
        scrollTrigger = null;
      }
      if (animation) {
        animation.kill();
        animation = null;
      }

      // Attendre que les dimensions soient calculées
      const sectionWidth = window.innerWidth;
      const totalWidth = sectionWidth * sections.length;

      // Définir la largeur du container explicitement
      container.style.width = `${totalWidth}px`;
      
      // S'assurer que chaque section fait exactement 100vw
      Array.from(sections).forEach((section) => {
        (section as HTMLElement).style.width = `${sectionWidth}px`;
      });

      // Calculer le déplacement : pour n sections, on déplace de (n-1) * largeur
      const totalScrollDistance = sectionWidth * (sections.length - 1);

      // Créer l'animation avec x (pixels) au lieu de xPercent
      animation = gsap.to(container, {
        x: -totalScrollDistance,
        ease: 'none',
      });

      // Créer le ScrollTrigger
      scrollTrigger = ScrollTrigger.create({
        trigger: wrapper,
        pin: true,
        start: 'top top',
        end: `+=${totalScrollDistance}`,
        scrub: 1,
        animation: animation,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      scrollTriggerRef.current = scrollTrigger;

      // Refresh pour s'assurer que tout est bien calculé
      ScrollTrigger.refresh();
    };

    // Attendre que le DOM soit complètement rendu
    const timeoutId = setTimeout(() => {
      initScroll();
    }, 100);

    // Gérer le redimensionnement
    const handleResize = () => {
      clearTimeout(timeoutId);
      setTimeout(() => {
        initScroll();
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      if (scrollTrigger) {
        scrollTrigger.kill();
      }
      if (animation) {
        animation.kill();
      }
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === wrapper) {
          trigger.kill();
        }
      });
    };
  }, [items.length]);

  return (
    <section className={`relative w-full ${className}`}>
      <div
        ref={wrapperRef}
        className="horizontal-scroll-wrapper relative w-full h-screen overflow-hidden"
      >
        <div
          ref={containerRef}
          className="horizontal-scroll-container flex will-change-transform"
          style={{
            height: '100%',
            display: 'flex',
          }}
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              className="horizontal-scroll-section shrink-0"
              style={{
                width: '100vw',
                height: '100%',
                flexShrink: 0,
              }}
            >
              {item.content || (
                <div className={`w-full h-full flex items-center justify-center ${theme.bg} ${theme.text}`}>
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title || `Section ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-12">
                      {item.title && (
                        <h3 className={`text-4xl md:text-6xl font-black mb-4 ${theme.accent}`}>
                          {item.title}
                        </h3>
                      )}
                      <p className="text-lg opacity-60">Section {index + 1}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
