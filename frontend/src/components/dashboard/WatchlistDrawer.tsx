import React from 'react';
import type { WatchlistItem } from '../../types';
import { X, Trash2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  watchlist: WatchlistItem[];
  onRemove: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

export const WatchlistDrawer = ({ isOpen, onClose, watchlist, onRemove, onUpdateNotes }: Props) => {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-radar-bg/80 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-radar-bg border-l border-radar-cyan/20 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="px-6 py-5 border-b border-radar-cyan/30 flex justify-between items-center bg-radar-surface">
            <h2 className="text-xs font-mono tracking-widest text-radar-cyan uppercase">[ MONITORED OBJECTS ]</h2>
            <button onClick={onClose} className="p-2 hover:bg-radar-cyan/10 text-radar-text/60 hover:text-radar-cyan transition-colors">
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {watchlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-radar-text/50">
                <p>No objects tracked yet.</p>
              </div>
            ) : (
              watchlist.map(item => (
                <div key={item.id} className="bg-radar-surface p-4 border border-radar-cyan/20 relative">
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-radar-cyan/50"></div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-mono text-sm tracking-wide text-white uppercase">{item.asteroidName}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-radar-text/50 hover:text-rose-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea 
                    className="w-full bg-radar-bg border border-radar-cyan/20 p-3 text-xs font-mono text-radar-text/80 placeholder-radar-text/40 focus:outline-none focus:border-radar-cyan transition-colors resize-none"
                    rows={3}
                    placeholder="// ADD OBSERVATIONS..."
                    defaultValue={item.userNotes}
                    onBlur={(e) => onUpdateNotes(item.id, e.target.value)}
                  />
                  <div className="mt-2 text-[10px] text-radar-cyan/70 uppercase tracking-widest font-mono">
                    ID: {item.asteroidId}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};
