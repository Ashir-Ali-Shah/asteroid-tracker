import React from 'react';
import type { Asteroid } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Plus } from 'lucide-react';

interface Props {
  asteroids: Asteroid[];
  onAddWatchlist: (asteroid: Asteroid) => void;
}

export const AsteroidTable = ({ asteroids, onAddWatchlist }: Props) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-radar-text/80">
        <thead className="text-xs text-radar-text/60 uppercase bg-radar-surface/80 border-b border-radar-cyan/10">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Diameter (km)</th>
            <th className="px-6 py-4">Next Approach</th>
            <th className="px-6 py-4">Velocity (km/h)</th>
            <th className="px-6 py-4">Miss Distance (km)</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {asteroids.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-12 text-center text-radar-text/60">
                No telemetry data found for the given criteria.
              </td>
            </tr>
          ) : (
            asteroids.map(ast => {
              const approach = ast.closeApproaches[0];
              return (
              <tr key={ast.id} className="border-b border-radar-cyan/5 hover:bg-radar-cyan/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{ast.name}</td>
                  <td className="px-6 py-4"><Badge hazardous={ast.isPotentiallyHazardous} /></td>
                  <td className="px-6 py-4">
                    {ast.estimatedDiameter.minKm.toFixed(3)} - {ast.estimatedDiameter.maxKm.toFixed(3)}
                  </td>
                  <td className="px-6 py-4">{approach?.date || 'N/A'}</td>
                  <td className="px-6 py-4">{approach ? Number(approach.relativeVelocityKmh).toLocaleString(undefined, {maximumFractionDigits: 0}) : 'N/A'}</td>
                  <td className="px-6 py-4">{approach ? Number(approach.missDistanceKm).toLocaleString(undefined, {maximumFractionDigits: 0}) : 'N/A'}</td>
                  <td className="px-6 py-4">
                    <Button onClick={() => onAddWatchlist(ast)} className="!px-3 !py-1.5 flex items-center gap-1 !text-xs !bg-radar-surface hover:!bg-radar-emerald/80 text-radar-text hover:text-white">
                      <Plus size={14} /> Track
                    </Button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
