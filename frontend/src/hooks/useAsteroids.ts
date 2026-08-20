import { useState, useEffect } from 'react';
import type { Asteroid } from '../types';
import { getTodayAsteroids, searchAsteroids } from '../api/asteroids';

export const useAsteroids = () => {
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchToday = async () => {
    setLoading(true);
    try {
      const data = await getTodayAsteroids();
      setAsteroids(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const search = async (startDate: string, endDate: string, hazardousOnly: boolean) => {
    setLoading(true);
    try {
      const data = await searchAsteroids(startDate, endDate, hazardousOnly);
      setAsteroids(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchToday();
  }, []);

  return { asteroids, loading, error, search, fetchToday };
};
