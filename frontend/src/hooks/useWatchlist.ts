import { useState, useEffect } from 'react';
import type { WatchlistItem, WatchlistRequest } from '../types';
import { getWatchlist, addToWatchlist, removeFromWatchlist } from '../api/asteroids';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    setLoading(true);
    try {
      const data = await getWatchlist();
      setWatchlist(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const add = async (req: WatchlistRequest) => {
    const newItem = await addToWatchlist(req);
    setWatchlist(prev => {
      const existing = prev.findIndex(i => i.asteroidId === req.asteroidId);
      if (existing >= 0) {
        const next = [...prev];
        next[existing] = newItem;
        return next;
      }
      return [...prev, newItem];
    });
  };

  const remove = async (id: string) => {
    await removeFromWatchlist(id);
    setWatchlist(prev => prev.filter(i => i.id !== id));
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  return { watchlist, loading, add, remove };
};
