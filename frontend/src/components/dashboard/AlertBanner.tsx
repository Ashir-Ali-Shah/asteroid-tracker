import React from 'react';
import type { Asteroid } from '../../types';
import { AlertTriangle } from 'lucide-react';

interface Props {
  alerts: Asteroid[];
}

export const AlertBanner = ({ alerts }: Props) => {
  if (alerts.length === 0) return null;

  return (
    <div className="bg-rose-500/10 border-l-4 border-rose-500 p-4 mb-6 rounded-r-lg flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
      <AlertTriangle className="text-rose-500 mt-0.5 shrink-0" size={20} />
      <div>
        <h3 className="text-rose-400 font-medium tracking-wide">Hazardous Approaches Detected ({alerts.length})</h3>
        <p className="text-rose-400/80 text-sm mt-1 leading-relaxed">
          The following objects are flagged as potentially hazardous: <span className="font-medium">{alerts.map(a => a.name).join(', ')}</span>.
        </p>
      </div>
    </div>
  );
};
