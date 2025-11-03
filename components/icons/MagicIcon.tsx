import React from 'react';

export const MagicIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L11.28 9.72a1.21 1.21 0 0 0 0 1.72l8.64 8.64a1.21 1.21 0 0 0 1.72 0l1.28-1.28a1.21 1.21 0 0 0 0-1.72L14.28 10.4" />
    <path d="m14 7 3 3" />
    <path d="M5 6v4" />
    <path d="M3 8h4" />
    <path d="M6 17v4" />
    <path d="M4 19h4" />
  </svg>
);
