import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-radar-surface rounded-none border border-radar-cyan/30 relative font-sans ${className}`}>
    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-radar-cyan"></div>
    {children}
  </div>
);
