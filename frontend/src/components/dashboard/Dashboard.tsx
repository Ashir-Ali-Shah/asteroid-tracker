import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAsteroids } from '../../hooks/useAsteroids';
import { useWatchlist } from '../../hooks/useWatchlist';
import { useSseAlerts } from '../../hooks/useSseAlerts';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../ui/Card';
import { AsteroidTable } from './AsteroidTable';
import { AlertBanner } from './AlertBanner';
import { WatchlistDrawer } from './WatchlistDrawer';
import { Shield, Activity, Target, Satellite, List, LogIn, LogOut, UserPlus } from 'lucide-react';
import { Button } from '../ui/Button';

export const Dashboard = () => {
  const { asteroids, loading, search } = useAsteroids();
  const { watchlist, add, remove, loading: wlLoading } = useWatchlist();
  const { alerts } = useSseAlerts();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  
  // Stats
  const hazardousCount = asteroids.filter(a => a.isPotentiallyHazardous).length;
  
  const closestObj = [...asteroids].sort((a, b) => 
    (a.closeApproaches[0]?.missDistanceKm || Infinity) - (b.closeApproaches[0]?.missDistanceKm || Infinity)
  )[0];

  const fastestObj = [...asteroids].sort((a, b) => 
    (b.closeApproaches[0]?.relativeVelocityKmh || 0) - (a.closeApproaches[0]?.relativeVelocityKmh || 0)
  )[0];

  const handleUpdateNotes = (id: string, notes: string) => {
    // Optional feature for future local update
  };

  const handleWatchlistAction = (action: () => void) => {
    if (!user) {
      navigate('/login');
    } else {
      action();
    }
  };

  return (
    <div className="min-h-screen bg-radar-bg text-radar-text font-sans selection:bg-radar-cyan/30">
      <header className="border-b border-radar-cyan/10 bg-radar-bg/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-radar-cyan flex items-center justify-center">
              <Shield size={18} className="text-black" />
            </div>
            <h1 className="text-sm font-mono tracking-widest text-radar-cyan uppercase">[ PLANETARY DEFENSE HUB ]</h1>
          </div>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Button onClick={() => handleWatchlistAction(() => setDrawerOpen(true))} className="!py-1.5 flex items-center gap-2 mr-2">
              <List size={16} /> 
              Watchlist
              {watchlist.length > 0 && user && (
                <span className="bg-radar-cyan text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1 shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  {watchlist.length}
                </span>
              )}
            </Button>
            
            {user ? (
              <div className="flex items-center gap-4 border-l border-radar-cyan/30 pl-4 font-mono tracking-widest text-xs uppercase">
                <span className="text-radar-text/70">// USER: <span className="text-radar-cyan">{user.username}</span></span>
                <button onClick={logout} className="text-radar-text/70 hover:text-radar-cyan transition-colors flex items-center gap-1">
                  <LogOut size={14} /> [ LOG OUT ]
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 border-l border-radar-cyan/30 pl-4 font-mono tracking-widest text-xs uppercase">
                <button onClick={() => navigate('/login')} className="text-radar-text/70 hover:text-white transition-colors flex items-center gap-1">
                  <LogIn size={14} /> [ LOG IN ]
                </button>
                <button onClick={() => navigate('/signup')} className="bg-radar-cyan hover:bg-radar-cyan/80 text-black px-3 py-1.5 transition-colors flex items-center gap-1">
                  <UserPlus size={14} /> [ SIGN UP ]
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AlertBanner alerts={alerts} />
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-5 flex flex-col justify-between bg-radar-surface relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Activity size={100} className="text-radar-cyan" />
            </div>
            <h3 className="text-radar-text/60 font-mono tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
              <Activity size={14} className="text-radar-cyan" /> // TRACKED TODAY
            </h3>
            <div className="text-2xl font-mono font-bold text-white">{loading ? '-' : asteroids.length}</div>
          </Card>
          
          <Card className="p-5 flex flex-col justify-between bg-radar-surface relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Target size={100} className="text-radar-cyan" />
            </div>
            <h3 className="text-radar-text/60 font-mono tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
              <Target size={14} className="text-radar-cyan" /> // HAZARDOUS
            </h3>
            <div className="text-2xl font-mono font-bold text-radar-cyan">{loading ? '-' : hazardousCount}</div>
          </Card>

          <Card className="p-5 flex flex-col justify-between bg-radar-surface relative overflow-hidden group">
             <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Target size={100} className="text-radar-cyan" />
            </div>
            <h3 className="text-radar-text/60 font-mono tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
              <Target size={14} className="text-radar-cyan" /> // CLOSEST APPR.
            </h3>
            <div>
              <div className="text-lg font-bold text-white truncate" title={closestObj?.name}>{closestObj ? closestObj.name : '-'}</div>
              <div className="text-xs font-mono text-radar-cyan mt-1">
                {closestObj ? `${Number(closestObj.closeApproaches[0]?.missDistanceKm).toLocaleString(undefined, {maximumFractionDigits: 0})} KM` : '-'}
              </div>
            </div>
          </Card>

          <Card className="p-5 flex flex-col justify-between bg-radar-surface relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Satellite size={100} className="text-radar-cyan" />
            </div>
            <h3 className="text-radar-text/60 font-mono tracking-widest text-xs uppercase mb-4 flex items-center gap-2">
              <Satellite size={14} className="text-radar-cyan" /> // MAX VELOCITY
            </h3>
            <div>
              <div className="text-lg font-bold text-white truncate" title={fastestObj?.name}>{fastestObj ? fastestObj.name : '-'}</div>
              <div className="text-xs font-mono text-radar-cyan mt-1">
                {fastestObj ? `${Number(fastestObj.closeApproaches[0]?.relativeVelocityKmh).toLocaleString(undefined, {maximumFractionDigits: 0})} KM/H` : '-'}
              </div>
            </div>
          </Card>
        </div>



        {/* Data Grid */}
        <Card className="mb-8">
          <div className="p-5 border-b border-radar-cyan/30 flex justify-between items-center bg-radar-surface">
            <h2 className="text-xs font-mono tracking-widest text-radar-cyan uppercase">[ LIVE TELEMETRY FEED ]</h2>
          </div>
          {loading ? (
            <div className="p-12 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
            </div>
          ) : (
            <AsteroidTable 
              asteroids={asteroids} 
              onAddWatchlist={(ast) => handleWatchlistAction(() => add({ asteroidId: ast.id, asteroidName: ast.name, userNotes: '' }))} 
            />
          )}
        </Card>
        
      </main>

      <footer className="border-t border-radar-cyan/10 py-6 mt-12 bg-radar-bg/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-radar-text/50 text-sm">
          <p>Data provided by NASA / JPL-Caltech NeoWs. Not an official NASA application.</p>
        </div>
      </footer>

      <WatchlistDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        watchlist={watchlist}
        onRemove={remove}
        onUpdateNotes={handleUpdateNotes}
      />
    </div>
  );
};
