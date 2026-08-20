import { useState, useEffect } from 'react';
import type { Asteroid } from '../types';

export const useSseAlerts = () => {
  const [alerts, setAlerts] = useState<Asteroid[]>([]);

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:8081/api/v1/asteroids/stream');
    
    eventSource.addEventListener('asteroid-alert', (event) => {
      try {
        const newAlerts = JSON.parse(event.data);
        setAlerts(newAlerts);
      } catch (err) {
        console.error("Failed to parse SSE", err);
      }
    });

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return { alerts };
};
