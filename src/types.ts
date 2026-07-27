export interface Tile {
  value: number;    // 0 = Empty, 1-9 = Growth Stage
  symbol: string;   // '.' = Empty, 'F' = Fern, 'S' = Sunflower, 'B' = Bonsai
  cropName?: string;
  plantedAt?: number;
}

export type ResourceType = 'fern' | 'sunshine' | 'rain';

export interface Inventory {
  fern: number;      // Seed count
  sunshine: number;  // Sunshine count
  rain: number;      // Rain count
}

export type ActionTool = 'plant' | 'sunshine' | 'rain' | null;

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'plant' | 'sunshine' | 'rain' | 'harvest' | 'rest' | 'system';
}

export interface Stats {
  totalHarvested: number;
  totalPlanted: number;
  sunshineApplied: number;
  rainApplied: number;
  restingCount: number;
}
