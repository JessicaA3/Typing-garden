import React from 'react';

export const SproutIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path 
        d="M12 4C12 4 14 8 18 8C18 8 14 8 12 12C12 12 10 8 6 8C6 8 10 8 12 4Z" 
        fill="#9AE6B4" 
        stroke="#588157" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
    <path 
        d="M12 12V20" 
        stroke="#588157" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    />
  </svg>
);