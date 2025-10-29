import React, { useEffect } from 'react';

interface FireflyProps {
  message: string;
  onComplete: () => void;
}

export const Firefly: React.FC<FireflyProps> = ({ message, onComplete }) => {
  // Set a timer to automatically remove the firefly after its animation cycle
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 12000); // Total duration of the fly-in-out animation

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 10 }}
    >
      <style>
        {`
          @keyframes fly-in-out {
            0% { opacity: 0; transform: translate(110%, 60%) scale(0.5); }
            10% { opacity: 1; transform: translate(50%, 40%) scale(1); }
            90% { opacity: 1; transform: translate(50%, 40%) scale(1); }
            100% { opacity: 0; transform: translate(-10%, 20%) scale(0.5); }
          }
          @keyframes glow {
            0%, 100% { filter: drop-shadow(0 0 3px #fde68a); }
            50% { filter: drop-shadow(0 0 8px #fde68a); }
          }
        `}
      </style>
      <div
        className="absolute w-64"
        style={{
          animation: 'fly-in-out 12s ease-in-out forwards',
        }}
      >
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-background border-2 border-accent rounded-xl shadow-lg text-center text-text-main text-sm"
          style={{ minWidth: '150px' }}
        >
          {message}
        </div>
        <svg
          viewBox="0 0 20 20"
          className="absolute w-5 h-5 -top-2 -right-2"
          style={{ animation: 'glow 2s infinite ease-in-out' }}
        >
          <circle cx="10" cy="10" r="8" fill="#fef08a" />
          <circle cx="10" cy="10" r="4" fill="#ffff00" />
        </svg>
      </div>
    </div>
  );
};
