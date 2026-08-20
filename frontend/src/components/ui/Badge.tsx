import React from 'react';

export const Badge = ({ hazardous }: { hazardous: boolean }) => (
  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${hazardous ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-radar-emerald/20 text-radar-emerald border border-radar-emerald/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]'}`}>
    {hazardous ? 'Hazardous' : 'Safe'}
  </span>
);
