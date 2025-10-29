import React from 'react';

interface ButterflyProps {
  id: string;
  x: number;
  y: number;
  size: number;
  color1: string;
  color2: string;
  delay: number;
}

export const Butterfly: React.FC<ButterflyProps> = ({ id, x, y, size, color1, color2, delay }) => {
  const seed = parseInt(id.replace(/[^0-9]/g, ''));
  const animationDuration = 4 + (seed % 3); // 4-6 seconds
  const flutterDuration = 0.3 + (seed % 4 / 10); // 0.3-0.6 seconds

  return (
    <div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        transform: `translateX(-50%)`,
        opacity: 0,
        animation: `fadeIn 0.5s ${delay}ms forwards, fly ${animationDuration}s ${delay}ms infinite ease-in-out`,
        pointerEvents: 'none',
      }}
    >
      <style>
        {`
          @keyframes fadeIn { to { opacity: 1; } }
          @keyframes fly {
            0% { transform: translate(-50%, 0px); }
            50% { transform: translate(-50%, -15px) scale(1.05); }
            100% { transform: translate(-50%, 0px); }
          }
          .wing {
            animation: flutter ${flutterDuration}s infinite ease-in-out;
            transform-origin: center center;
          }
          .wing.right {
            animation-delay: ${flutterDuration / 2}s;
          }
          @keyframes flutter {
            0% { transform: scale(1, 1) rotate(0deg); }
            50% { transform: scale(0.9, 1.1) rotate(5deg); }
            100% { transform: scale(1, 1) rotate(0deg); }
          }
        `}
      </style>
      <svg viewBox="0 0 100 100" className="w-full h-full" style={{ overflow: 'visible' }}>
        <g transform="rotate(-15)">
            {/* Left Wing */}
            <path 
                className="wing left"
                d="M 50 50 C 10 10, 10 90, 50 50 Z" 
                fill={color1} 
                stroke={color2}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
             {/* Right Wing */}
             <path 
                className="wing right"
                d="M 50 50 C 90 10, 90 90, 50 50 Z" 
                fill={color1}
                stroke={color2}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Body */}
            <ellipse cx="50" cy="50" rx="5" ry="15" fill={color2} />
        </g>
      </svg>
    </div>
  );
};
