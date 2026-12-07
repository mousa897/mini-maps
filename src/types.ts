// A city or landmark on the map.
export interface Place {
  id: number;
  name: string;
  region: string; // governorate
  rating: number; // 1-5
  distanceFromAmmanKm: number; // approximate road distance
}

// A two-way road between two places (refers to Place ids).
export interface Road {
  from: number;
  to: number;
  distanceKm: number;
}
