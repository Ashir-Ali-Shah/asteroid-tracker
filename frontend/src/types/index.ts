export interface DiameterRange {
  minKm: number;
  maxKm: number;
}

export interface CloseApproach {
  date: string;
  relativeVelocityKmh: number;
  missDistanceKm: number;
}

export interface Asteroid {
  id: string;
  name: string;
  estimatedDiameter: DiameterRange;
  isPotentiallyHazardous: boolean;
  closeApproaches: CloseApproach[];
}

export interface WatchlistRequest {
  asteroidId: string;
  asteroidName: string;
  userNotes: string;
}

export interface WatchlistItem {
  id: string;
  asteroidId: string;
  asteroidName: string;
  userNotes: string;
  createdAt: string;
  updatedAt: string;
}
