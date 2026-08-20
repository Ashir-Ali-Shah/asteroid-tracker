import api from './client';
import type { Asteroid, WatchlistItem, WatchlistRequest } from '../types';

export const getTodayAsteroids = () => api.get<Asteroid[]>('/asteroids/today').then(res => res.data);
export const searchAsteroids = (startDate: string, endDate: string, hazardousOnly: boolean) => 
  api.get<Asteroid[]>('/asteroids/search', { params: { startDate, endDate, hazardousOnly } }).then(res => res.data);

export const getWatchlist = () => api.get<WatchlistItem[]>('/watchlist').then(res => res.data);
export const addToWatchlist = (req: WatchlistRequest) => api.post<WatchlistItem>('/watchlist', req).then(res => res.data);
export const removeFromWatchlist = (id: string) => api.delete(`/watchlist/${id}`).then(res => res.data);
