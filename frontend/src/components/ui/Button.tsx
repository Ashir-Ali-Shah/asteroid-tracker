import React from 'react';

export const Button = ({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button 
    className={`px-4 py-2 bg-radar-cyan hover:bg-radar-cyan/80 text-black font-mono font-bold tracking-widest text-xs uppercase transition-colors ${className}`}
    {...props}
  >
    {children}
  </button>
);
