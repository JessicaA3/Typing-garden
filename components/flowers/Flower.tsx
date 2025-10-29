import React from 'react';

interface FlowerProps {
  id: number | string;
  x: number; // % position from left
  stemHeight: number; // pixel height of stem
  size: number; // pixel radius of flower head
  petalCount: number;
  colors: {
    petal: string;
    center: string;
    petal2: string;
  };
  rotation: number;
  delay: number;
  flowerType: 'daisy' | 'fancy';
}

const Leaf: React.FC<{transform: string}> = ({transform}) => (
    <path 
        d="M0,0 C10,10 10,20 0,30 C-10,20 -10,10 0,0 Z"
        fill="#86C454"
        stroke="#588157"
        strokeWidth="1"
        transform={transform}
    />
);

const DaisyPetals: React.FC<Pick<FlowerProps, 'petalCount' | 'size' | 'colors'>> = ({ petalCount, size, colors }) => {
    const angleStep = 360 / petalCount;
    return (
        <g>
            {Array.from({ length: petalCount }).map((_, i) => (
                <ellipse
                    key={i}
                    cx="0"
                    cy="0"
                    rx={size / 2.2}
                    ry={size / 1.1}
                    fill={colors.petal}
                    transform={`rotate(${i * angleStep})`}
                    style={{ transformOrigin: '0 0' }}
                    stroke={colors.center}
                    strokeWidth="1"
                />
            ))}
        </g>
    );
};

const FancyPetals: React.FC<Pick<FlowerProps, 'petalCount' | 'size' | 'colors'>> = ({ petalCount, size, colors }) => {
    const angleStep = 360 / petalCount;
    return (
        <g>
            {/* Back layer */}
            {Array.from({ length: petalCount }).map((_, i) => (
                <ellipse
                    key={`back-${i}`}
                    cx="0"
                    cy="0"
                    rx={size / 2.5}
                    ry={size / 1.2}
                    fill={colors.petal2}
                    transform={`rotate(${i * angleStep + angleStep / 2})`}
                    style={{ transformOrigin: '0 0' }}
                />
            ))}
            {/* Front layer */}
            {Array.from({ length: petalCount }).map((_, i) => (
                <ellipse
                    key={`front-${i}`}
                    cx="0"
                    cy="0"
                    rx={size / 3}
                    ry={size / 1.5}
                    fill={colors.petal}
                    transform={`rotate(${i * angleStep})`}
                    style={{ transformOrigin: '0 0' }}
                    stroke={colors.center}
                    strokeWidth="1"
                />
            ))}
        </g>
    );
};


export const Flower: React.FC<FlowerProps> = ({ id, x, stemHeight, size, petalCount, colors, rotation, delay, flowerType }) => {
  const angleStep = 360 / petalCount;
  const svgWidth = size * 3;
  const svgHeight = stemHeight + size;
  const seed = typeof id === 'string' ? parseInt(id.replace(/[^0-9]/g, '')) : id;
  const stemBend = -10 + (seed % 10) * 2; // Unique bend for each flower

  // Randomly add 1 or 2 leaves
  const numLeaves = 1 + Math.round(seed % 2); 
  const leaves = [];
  if (numLeaves > 0) {
      const leafY = svgHeight * 0.4 + (seed % 5 / 5) * (svgHeight * 0.4);
      const leafX = size * 1.5 + stemBend * (leafY / svgHeight);
      leaves.push(<Leaf key="l1" transform={`translate(${leafX}, ${leafY}) scale(0.4) rotate(30)`} />);
  }
   if (numLeaves > 1) {
      const leafY = svgHeight * 0.6 + (seed % 3 / 3) * (svgHeight * 0.2);
      const leafX = size * 1.5 + stemBend * (leafY / svgHeight);
      leaves.push(<Leaf key="l2" transform={`translate(${leafX}, ${leafY}) scale(0.35) rotate(-40)`} />);
  }


  return (
    <div 
        className="absolute bottom-0"
        style={{
            left: `${x}%`,
            width: `${svgWidth}px`,
            height: `${svgHeight}px`,
            transform: `translateX(-50%)`,
            opacity: 0,
            animation: `fadeIn 0.5s ${delay}ms forwards`,
            pointerEvents: 'none',
        }}
    >
        <style>
        {`
            @keyframes fadeIn { to { opacity: 1; } }
        `}
        </style>
        <svg 
            viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
            className="w-full h-full"
            style={{ overflow: 'visible' }}
        >
            <defs>
                <linearGradient id={`stemGradient-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#86C454' }} />
                    <stop offset="100%" style={{ stopColor: '#588157' }} />
                </linearGradient>
            </defs>

            {/* Stem */}
            <path
                d={`M ${svgWidth/2},${svgHeight} Q ${svgWidth/2 + stemBend},${svgHeight/2} ${svgWidth/2},${size / 2}`}
                stroke={`url(#stemGradient-${id})`}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
            {leaves}
            {/* Flower Head */}
            <g transform={`translate(${svgWidth/2}, ${size / 2}) rotate(${rotation})`}>
                {flowerType === 'fancy' ? (
                   <FancyPetals petalCount={petalCount} size={size} colors={colors} />
                ) : (
                   <DaisyPetals petalCount={petalCount} size={size} colors={colors} />
                )}
                {/* Center */}
                <circle cx="0" cy="0" r={size / 3} fill={colors.center} stroke="white" strokeWidth="1" />
            </g>
        </svg>
    </div>
  );
};
