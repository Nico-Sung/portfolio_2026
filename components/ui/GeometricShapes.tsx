'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Theme } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface GeometricShapesProps {
  theme: Theme;
  variant?: 'hero' | 'about' | 'projects' | 'footer';
}

export const GeometricShapes = ({ theme, variant = 'hero' }: GeometricShapesProps) => {
  // Formes blob SVG personnalisées
  const blobPath1 = "M30.7,-44.1C39.2,-35.2,44.5,-23.8,47.2,-12.1C49.9,-0.4,50,11.6,45.8,21.5C41.6,31.4,33.1,39.2,23.2,44.1C13.3,49,2,51,-8.5,48.9C-19,46.8,-28.8,40.5,-36.2,32.1C-43.6,23.7,-48.6,13.2,-48.1,2.9C-47.6,-7.4,-41.6,-17.5,-34.1,-25.8C-26.6,-34.1,-17.6,-40.6,-7.8,-43.2C2,-45.8,12.6,-44.5,30.7,-44.1Z";
  const blobPath2 = "M25.3,-35.2C32.1,-28.4,36.2,-19.8,38.5,-10.9C40.8,-2,41.3,7.2,38.2,15.2C35.1,23.2,28.4,30,20.5,34.2C12.6,38.4,3.5,40,-5.2,38.8C-13.9,37.6,-22.4,33.6,-28.8,27.6C-35.2,21.6,-39.5,13.6,-40.1,5.2C-40.7,-3.2,-37.6,-12,-32.2,-19.1C-26.8,-26.2,-19.1,-31.6,-10.8,-34.2C-2.5,-36.8,6.4,-36.6,25.3,-35.2Z";
  const blobPath3 = "M35.1,-48.2C45.2,-40.1,53.1,-29.8,56.5,-18.2C59.9,-6.6,58.8,6.3,54.8,17.8C50.8,29.3,43.9,39.4,34.8,46.2C25.7,53,14.4,56.5,2.8,55.8C-8.8,55.1,-20.6,50.2,-30.2,42.8C-39.8,35.4,-47.2,25.5,-50.8,14.3C-54.4,3.1,-54.2,-9.4,-49.8,-20.1C-45.4,-30.8,-36.8,-39.7,-26.5,-45.8C-16.2,-51.9,-4.2,-55.2,7.1,-54.1C18.4,-53,29.5,-47.5,35.1,-48.2Z";

  // Générer des valeurs aléatoires pour chaque forme (mais stables)
  const getRandomSeed = (index: number, variant: string) => {
    const seed = `${variant}-${index}`.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return seed;
  };

  const random = (index: number, min: number, max: number) => {
    const seed = getRandomSeed(index, variant);
    return min + (seed % (max - min + 1));
  };

  // Configuration par variant avec variations organiques
  const getShapesConfig = () => {
    switch (variant) {
      case 'hero':
        return {
          shapes: [
            { 
              type: 'circle', 
              size: 180 + random(0, -30, 30), 
              top: `${8 + random(0, -2, 4)}%`, 
              left: `${4 + random(0, -2, 3)}%`, 
              borderWidth: 3 + random(0, 0, 1), 
              rotation: random(0, -5, 5), 
              delay: 0,
              irregularity: random(0, 0, 3),
            },
            { 
              type: 'rounded-rect', 
              width: 140 + random(1, -20, 20), 
              height: 140 + random(1, -20, 20), 
              top: `${68 + random(1, -3, 5)}%`, 
              right: `${7 + random(1, -2, 3)}%`, 
              borderWidth: 2 + random(1, 0, 2), 
              rotation: 12 + random(1, -8, 8), 
              delay: 0.15,
              irregularity: random(1, 1, 4),
            },
            { 
              type: 'blob', 
              path: blobPath1, 
              top: `${28 + random(2, -4, 6)}%`, 
              right: `${14 + random(2, -3, 4)}%`, 
              borderWidth: 2 + random(2, 0, 2), 
              rotation: random(2, -10, 10), 
              delay: 0.3,
              irregularity: random(2, 0, 2),
            },
            { 
              type: 'circle', 
              size: 110 + random(3, -15, 20), 
              bottom: `${18 + random(3, -3, 5)}%`, 
              left: `${9 + random(3, -2, 4)}%`, 
              borderWidth: 2 + random(3, 0, 2), 
              rotation: random(3, -8, 8), 
              delay: 0.5,
              irregularity: random(3, 0, 3),
            },
          ],
          zIndex: 1,
        };
      case 'about':
        return {
          shapes: [
            { 
              type: 'rounded-rect', 
              width: 170 + random(0, -25, 25), 
              height: 170 + random(0, -25, 25), 
              top: `${13 + random(0, -3, 4)}%`, 
              left: `${1 + random(0, -1, 2)}%`, 
              borderWidth: 2 + random(0, 0, 2), 
              rotation: -8 + random(0, -5, 5), 
              delay: 0,
              irregularity: random(0, 1, 3),
            },
            { 
              type: 'circle', 
              size: 130 + random(1, -20, 25), 
              bottom: `${9 + random(1, -3, 4)}%`, 
              right: `${4 + random(1, -2, 3)}%`, 
              borderWidth: 3 + random(1, 0, 2), 
              rotation: random(1, -5, 5), 
              delay: 0.25,
              irregularity: random(1, 0, 2),
            },
            { 
              type: 'blob', 
              path: blobPath2, 
              top: `${48 + random(2, -5, 6)}%`, 
              right: `${2 + random(2, -2, 3)}%`, 
              borderWidth: 2 + random(2, 0, 2), 
              rotation: random(2, -8, 8), 
              delay: 0.4,
              irregularity: random(2, 0, 3),
            },
          ],
          zIndex: 0,
        };
      case 'projects':
        return {
          shapes: [
            { 
              type: 'circle', 
              size: 150 + random(0, -20, 25), 
              top: `${18 + random(0, -3, 5)}%`, 
              left: `${2 + random(0, -1, 3)}%`, 
              borderWidth: 2 + random(0, 0, 2), 
              rotation: random(0, -6, 6), 
              delay: 0,
              irregularity: random(0, 0, 3),
            },
            { 
              type: 'rounded-rect', 
              width: 110 + random(1, -15, 20), 
              height: 110 + random(1, -15, 20), 
              bottom: `${13 + random(1, -3, 5)}%`, 
              right: `${7 + random(1, -2, 4)}%`, 
              borderWidth: 3 + random(1, 0, 2), 
              rotation: 18 + random(1, -7, 7), 
              delay: 0.3,
              irregularity: random(1, 1, 4),
            },
            { 
              type: 'blob', 
              path: blobPath3, 
              top: `${58 + random(2, -5, 6)}%`, 
              left: `${0 + random(2, -1, 2)}%`, 
              borderWidth: 2 + random(2, 0, 2), 
              rotation: random(2, -10, 10), 
              delay: 0.5,
              irregularity: random(2, 0, 2),
            },
          ],
          zIndex: 0,
        };
      case 'footer':
        return {
          shapes: [
            { 
              type: 'circle', 
              size: 200 + random(0, -30, 35), 
              top: `${8 + random(0, -3, 5)}%`, 
              right: `${9 + random(0, -3, 4)}%`, 
              borderWidth: 3 + random(0, 0, 2), 
              rotation: random(0, -5, 5), 
              delay: 0,
              irregularity: random(0, 0, 3),
            },
            { 
              type: 'rounded-rect', 
              width: 190 + random(1, -25, 30), 
              height: 190 + random(1, -25, 30), 
              bottom: `${13 + random(1, -4, 6)}%`, 
              left: `${4 + random(1, -2, 3)}%`, 
              borderWidth: 2 + random(1, 0, 2), 
              rotation: -12 + random(1, -6, 6), 
              delay: 0.25,
              irregularity: random(1, 1, 4),
            },
            { 
              type: 'blob', 
              path: blobPath1, 
              top: `${38 + random(2, -5, 7)}%`, 
              right: `${2 + random(2, -2, 4)}%`, 
              borderWidth: 2 + random(2, 0, 2), 
              rotation: random(2, -8, 8), 
              delay: 0.4,
              irregularity: random(2, 0, 2),
            },
          ],
          zIndex: 0,
        };
      default:
        return { shapes: [], zIndex: 0 };
    }
  };

  const config = getShapesConfig();

  // Extraire la couleur de l'accent (format: "text-[#CCFF00]")
  const getBorderColor = () => {
    if (theme.accent.includes('#CCFF00')) {
      return '#CCFF00';
    }
    return '#EAEAEA';
  };

  const borderColor = getBorderColor();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const shapes = containerRef.current.querySelectorAll('.geometric-shape');
    const parentSection = containerRef.current.closest('section') || containerRef.current.parentElement;
    
    if (!parentSection) return;

    // Animation initiale d'apparition pour toutes les formes
    shapes.forEach((shape, index) => {
      const shapeElement = shape as HTMLElement;
      const shapeConfig = config.shapes[index];
      
      gsap.fromTo(shapeElement, 
        { opacity: 0, scale: 0.8 },
        { 
          opacity: shapeElement.classList.contains('rounded-rect') ? 0.12 : 0.15,
          scale: 1,
          duration: 0.8,
          delay: shapeConfig?.delay || 0,
          ease: 'power2.out'
        }
      );
    });

    // Animation au scroll avec ScrollTrigger - mouvements organiques et irréguliers
    shapes.forEach((shape, index) => {
      const shapeElement = shape as HTMLElement;
      const shapeConfig = config.shapes[index];
      const seed = getRandomSeed(index, variant);
      
      // Valeurs aléatoires mais stables pour chaque forme
      const rotSpeed = (seed % 3) + 0.5 + (index * 0.2);
      const rotDirection = seed % 2 === 0 ? 1 : -1;
      const moveAmplitude = 25 + (seed % 15);
      const moveFrequency = 1.2 + (seed % 5) * 0.3;
      const scaleVariation = 0.08 + (seed % 5) * 0.02;
      
      ScrollTrigger.create({
        trigger: parentSection,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8 + (seed % 3) * 0.3, // Scrub variable pour chaque forme
        onUpdate: (self) => {
          const progress = self.progress;
          
          // Rotation irrégulière avec variations
          const rotation = progress * 360 * rotSpeed * rotDirection + 
                          Math.sin(progress * Math.PI * 3) * (seed % 10);
          
          // Translation organique avec patterns chaotiques
          const translateY = Math.sin(progress * Math.PI * moveFrequency) * moveAmplitude +
                            Math.cos(progress * Math.PI * (moveFrequency * 1.7)) * (moveAmplitude * 0.6);
          const translateX = Math.cos(progress * Math.PI * (moveFrequency * 0.8)) * (moveAmplitude * 0.7) +
                            Math.sin(progress * Math.PI * (moveFrequency * 2.3)) * (moveAmplitude * 0.4);
          
          // Scale irrégulier avec variations subtiles
          const scale = 1 + Math.sin(progress * Math.PI * (1.5 + index * 0.2)) * scaleVariation * 
                       (seed % 2 === 0 ? 1 : -1);
          
          // Opacité légèrement variable
          const opacity = (shapeElement.classList.contains('rounded-rect') ? 0.12 : 0.15) + 
                         Math.sin(progress * Math.PI * 2) * 0.03;
          
          gsap.set(shapeElement, { 
            rotation: rotation,
            y: translateY,
            x: translateX,
            scale: scale,
            opacity: opacity,
          });
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === parentSection) {
          trigger.kill();
        }
      });
    };
  }, [config.shapes, borderColor]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden" 
      style={{ zIndex: config.zIndex }}
    >
      {config.shapes.map((shape, index) => {
        if (shape.type === 'circle') {
          // Ajouter une légère déformation pour les cercles
          const irregularity = shape.irregularity || 0;
          const borderRadius = irregularity > 0 
            ? `${50 - irregularity}% ${50 + irregularity}% ${50 + irregularity * 0.7}% ${50 - irregularity * 0.7}%`
            : '50%';
          
          return (
            <div
              key={index}
              className="geometric-shape absolute"
              style={{
                width: shape.size,
                height: shape.size,
                top: shape.top,
                bottom: shape.bottom,
                left: shape.left,
                right: shape.right,
                border: `${shape.borderWidth}px solid ${borderColor}`,
                borderRadius: borderRadius,
                backgroundColor: 'transparent',
                zIndex: config.zIndex + index,
                transform: `rotate(${shape.rotation}deg)`,
              }}
            />
          );
        }

        if (shape.type === 'rounded-rect') {
          // Border radius irrégulier pour un look plus organique
          const irregularity = shape.irregularity || 0;
          const borderRadius = `${20 + irregularity * 2}px ${25 + irregularity * 3}px ${18 + irregularity * 2}px ${22 + irregularity * 2}px`;
          
          return (
            <div
              key={index}
              className="geometric-shape rounded-rect absolute"
              style={{
                width: shape.width,
                height: shape.height,
                top: shape.top,
                bottom: shape.bottom,
                left: shape.left,
                right: shape.right,
                border: `${shape.borderWidth}px solid ${borderColor}`,
                borderRadius: borderRadius,
                backgroundColor: 'transparent',
                zIndex: config.zIndex + index,
                transform: `rotate(${shape.rotation}deg)`,
              }}
            />
          );
        }

        if (shape.type === 'blob') {
          return (
            <svg
              key={index}
              className="geometric-shape absolute"
              style={{
                top: shape.top,
                bottom: shape.bottom,
                left: shape.left,
                right: shape.right,
                width: '200px',
                height: '200px',
                transform: 'translate(-50%, -50%)',
                zIndex: config.zIndex + index,
              }}
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d={shape.path}
                fill="none"
                stroke={borderColor}
                strokeWidth={shape.borderWidth}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          );
        }

        return null;
      })}
    </div>
  );
};
