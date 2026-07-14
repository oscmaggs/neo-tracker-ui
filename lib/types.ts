export interface Approach {
  asteroid_id: string;
  name: string;
  approach_date: string;
  diameter_min_m: number;
  diameter_max_m: number;
  velocity_kph: number;
  miss_distance_km: number;
  miss_distance_lunar: number;
  is_hazardous: boolean;
  jpl_url: string;
}
