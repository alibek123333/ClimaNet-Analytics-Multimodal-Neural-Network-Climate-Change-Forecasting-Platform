export type AsyncStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export type NavigationTab =
  | 'dashboard'
  | 'forecasting'
  | 'experiments'
  | 'notifications'
  | 'settings';

export type ClimateModality =
  | 'satellite_imagery'
  | 'era5_reanalysis'
  | 'ground_stations'
  | 'ghg_concentrations'
  | 'ocean_sst';

export type ClimateRegion =
  | 'central_asia'
  | 'global'
  | 'arctic'
  | 'eurasia';

export type ClimateScenario = 'SSP1-2.6' | 'SSP2-4.5' | 'SSP5-8.5';

export type TemperatureUnit = 'C' | 'K';

export type Language = 'en' | 'ru';

export interface ApiError {
  code: string;
  message: string;
  endpoint: string;
  timestamp: string;
}

export interface ApiRuntimeConfig {
  latencyMs: number;
  simulateError: boolean;
}
