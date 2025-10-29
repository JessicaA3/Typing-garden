import React from 'react';

export const JournalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M5 19.5C5 18.1193 6.11929 17 7.5 17H20" strokeWidth="2.5" />
        <path d="M7.5 3H19C19.5523 3 20 3.44772 20 4V21H7.5C6.11929 21 5 19.8807 5 18.5V4.5C5 3.67157 5.67157 3 6.5 3H7.5Z" strokeWidth="2.5" />
        <path d="M9 8H15" strokeWidth="2.5" />
        <path d="M9 12H15" strokeWidth="2.5" />
    </svg>
);