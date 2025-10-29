import React, { useMemo } from 'react';
import { Flower } from './flowers/Flower';
import { Butterfly } from './decorations/Butterfly';
import { Firefly } from './decorations/Firefly';

interface GardenProps {
  wordCount: number;
  date: Date;
  companionMessage: string | null;
  onCompanionMessageComplete: () => void;
}

// Simple pseudo-random number generator for deterministic "randomness"
function LCG(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 2 ** 32;
    return seed / 2 ** 32;
  };
}

const colorPalettes = [
  { petal: '#fecaca', center: '#fde68a' }, // red-200, yellow-200
  { petal: '#bfdbfe', center: '#fef08a' }, // blue-200, yellow-100
  { petal: '#d8b4fe', center: '#a7f3d0' }, // purple-300, green-200
  { petal: '#ffc0cb', center: '#ffff00' }, // Pink, Yellow
  { petal: '#add8e6', center: '#ff7f50' }, // Light Blue, Coral
  { petal: '#fbaed2', center: '#fae371' }, // Lavender Pink, Lemon
  { petal: '#a78bfa', center: '#fde68a' }, // Lavender, Yellow
  { petal: '#ff6eb4', center: '#fdf498' }, // Hot Pink, Vanilla
];

export const Garden: React.FC<GardenProps> = ({ wordCount, date, companionMessage, onCompanionMessageComplete }) => {
  const numElements = Math.floor(wordCount / 5);

  const gardenElements = useMemo(() => {
    // Seed the random number generator based on the date so each day's garden is unique but consistent
    const daySeed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
    const random = LCG(daySeed);
    
    const gardenHeight = 350; // Base height for calculations, matches min-h of container

    return Array.from({ length: numElements }, (_, i) => {
      // Occasionally, spawn a butterfly instead of a flower
      if (i > 0 && Math.floor(random() * 8) === 0) {
        return {
          type: 'butterfly',
          id: `b-${i}`,
          x: 10 + random() * 80,
          y: 20 + random() * 60,
          size: 30 + random() * 20,
          color1: colorPalettes[Math.floor(random() * colorPalettes.length)].petal,
          color2: colorPalettes[Math.floor(random() * colorPalettes.length)].center,
          delay: i * 150,
        };
      }

      // Otherwise, create a flower
      const paletteIndex1 = Math.floor(random() * colorPalettes.length);
      const paletteIndex2 = Math.floor(random() * colorPalettes.length);

      return {
        type: 'flower',
        id: `f-${i}`,
        x: 10 + random() * 80, // % position from left
        stemHeight: (gardenHeight * 0.2) + random() * (gardenHeight * 0.5), // pixel height
        size: 15 + random() * 15, // pixel radius of flower head
        petalCount: 5 + Math.floor(random() * 6),
        colors: {
            petal: colorPalettes[paletteIndex1].petal,
            center: colorPalettes[paletteIndex2].center,
            petal2: colorPalettes[Math.floor(random() * colorPalettes.length)].petal
        },
        rotation: -20 + random() * 40, // degrees
        delay: i * 100, // ms for animation stagger
        flowerType: random() > 0.2 ? 'daisy' : 'fancy',
      };
    });
  }, [numElements, date]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-end">
        <div className="relative w-full h-full min-h-[350px]">
            {companionMessage && (
              <Firefly message={companionMessage} onComplete={onCompanionMessageComplete} />
            )}
            {gardenElements.map(props => {
                if (props.type === 'flower') {
                    return <Flower key={props.id} {...props} />
                }
                if (props.type === 'butterfly') {
                    return <Butterfly key={props.id} {...props} />
                }
                return null;
            })}
        </div>
        <div className="w-full h-6 -mt-2">
            <svg viewBox="0 0 200 10" className="w-full h-full" preserveAspectRatio="none">
                <path 
                    d="M 0 5 Q 25 0, 50 5 T 100 5 T 150 5 T 200 5" 
                    fill="none" 
                    stroke="#86C454" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                />
                 <path 
                    d="M 0 6 Q 25 1, 50 6 T 100 6 T 150 6 T 200 6" 
                    fill="none" 
                    stroke="#9AE6B4" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                />
            </svg>
        </div>
    </div>
  );
};