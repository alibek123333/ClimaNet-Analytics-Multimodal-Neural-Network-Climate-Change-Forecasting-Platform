import {
  ClimateModality,
  ClimateRegion,
  ClimateScenario,
} from '@/shared/types/common';

export interface ModalityMetadata {
  id: ClimateModality;
  nameEn: string;
  nameRu: string;
  source: string;
  resolution: string;
  ingestionHealth: number;
  recordsPerDay: string;
  status: 'online' | 'degraded';
}

export const MODALITY_CATALOG: ModalityMetadata[] = [
  {
    id: 'satellite_imagery',
    nameEn: 'Satellite Remote Sensing',
    nameRu: 'Спутниковые снимки (ДЗЗ)',
    source: 'MODIS Terra / Sentinel-3 SLSTR',
    resolution: '1 km · 6-hr swath',
    ingestionHealth: 99.4,
    recordsPerDay: '142 GB',
    status: 'online',
  },
  {
    id: 'era5_reanalysis',
    nameEn: 'ERA5 Atmospheric Reanalysis',
    nameRu: 'Атмосферный реанализ ERA5',
    source: 'ECMWF Copernicus Climate Data Store',
    resolution: '0.25° grid · 37 pressure levels',
    ingestionHealth: 98.9,
    recordsPerDay: '86 GB',
    status: 'online',
  },
  {
    id: 'ground_stations',
    nameEn: 'Ground Weather Stations',
    nameRu: 'Наземные метеостанции',
    source: 'Kazhydromet / WMO SYNOP Network',
    resolution: '348 stations · 1-hr telemetry',
    ingestionHealth: 94.2,
    recordsPerDay: '4.8 GB',
    status: 'online',
  },
  {
    id: 'ghg_concentrations',
    nameEn: 'GHG & Aerosol Concentrations',
    nameRu: 'Концентрации ПГ и аэрозолей',
    source: 'Sentinel-5P TROPOMI & NOAA CO2/CH4',
    resolution: '5.5 km · daily column',
    ingestionHealth: 97.6,
    recordsPerDay: '29 GB',
    status: 'online',
  },
  {
    id: 'ocean_sst',
    nameEn: 'Oceanic SST & ENSO Indices',
    nameRu: 'ТПО океана и индексы ENSO',
    source: 'NOAA OISST v2.1 / Argo Floats',
    resolution: '0.25° · daily SST/salinity',
    ingestionHealth: 91.5,
    recordsPerDay: '18 GB',
    status: 'degraded',
  },
];

export interface SeedExperiment {
  id: string;
  name: string;
  architecture: string;
  fusionStrategy: 'Cross-Attention' | 'Late Fusion' | 'Hierarchical GNN' | 'Physics-Guided' | 'Unimodal Baseline';
  modalities: ClimateModality[];
  targetRegion: ClimateRegion;
  scenario: ClimateScenario;
  status: 'deployed' | 'training' | 'evaluating' | 'queued' | 'archived';
  rmse: number;
  mae: number;
  r2: number;
  crps: number;
  epochsCompleted: number;
  totalEpochs: number;
  author: string;
  updatedAt: string;
  notes: string;
}

export const INITIAL_EXPERIMENTS: SeedExperiment[] = [
  {
    id: 'exp-cmft-01',
    name: 'ClimaFusion-Transformer v3',
    architecture: 'Spatio-Temporal Multimodal Vision + Temporal Transformer',
    fusionStrategy: 'Cross-Attention',
    modalities: [
      'satellite_imagery',
      'era5_reanalysis',
      'ground_stations',
      'ghg_concentrations',
      'ocean_sst',
    ],
    targetRegion: 'central_asia',
    scenario: 'SSP2-4.5',
    status: 'deployed',
    rmse: 0.24,
    mae: 0.18,
    r2: 0.964,
    crps: 0.14,
    epochsCompleted: 120,
    totalEpochs: 120,
    author: 'Alibek S.',
    updatedAt: '2026-12-14T14:20:00Z',
    notes:
      'Primary dissertation model: cross-modal attention aligns MODIS thermal infrared rasters with ERA5 pressure fields and Kazhydromet station series.',
  },
  {
    id: 'exp-gnn-02',
    name: 'HydroConvLSTM-GNN',
    architecture: 'Graph Neural Network + ConvLSTM Encoder-Decoder',
    fusionStrategy: 'Hierarchical GNN',
    modalities: ['satellite_imagery', 'era5_reanalysis', 'ground_stations', 'ocean_sst'],
    targetRegion: 'eurasia',
    scenario: 'SSP5-8.5',
    status: 'training',
    rmse: 0.31,
    mae: 0.23,
    r2: 0.948,
    crps: 0.19,
    epochsCompleted: 78,
    totalEpochs: 100,
    author: 'Alibek S.',
    updatedAt: '2026-12-14T15:10:00Z',
    notes:
      'Models teleconnections across Eurasian steppe and Aral Sea basin using station adjacency graphs.',
  },
  {
    id: 'exp-pinn-03',
    name: 'SatERA5-PINN v2',
    architecture: 'Physics-Informed Neural Network with Energy-Balance Loss',
    fusionStrategy: 'Physics-Guided',
    modalities: ['satellite_imagery', 'era5_reanalysis', 'ghg_concentrations'],
    targetRegion: 'arctic',
    scenario: 'SSP5-8.5',
    status: 'evaluating',
    rmse: 0.28,
    mae: 0.21,
    r2: 0.955,
    crps: 0.16,
    epochsCompleted: 90,
    totalEpochs: 90,
    author: 'Dr. A. Nurpeisova',
    updatedAt: '2026-12-13T19:45:00Z',
    notes:
      'Incorporates radiative forcing conservation constraints to reduce drift on multi-decade Arctic amplification horizons.',
  },
  {
    id: 'exp-base-04',
    name: 'Unimodal ERA5-BiLSTM (Baseline)',
    architecture: 'Bidirectional LSTM (Single-Modality Ablation)',
    fusionStrategy: 'Unimodal Baseline',
    modalities: ['era5_reanalysis'],
    targetRegion: 'global',
    scenario: 'SSP2-4.5',
    status: 'deployed',
    rmse: 0.49,
    mae: 0.38,
    r2: 0.892,
    crps: 0.33,
    epochsCompleted: 80,
    totalEpochs: 80,
    author: 'Alibek S.',
    updatedAt: '2026-12-10T11:00:00Z',
    notes:
      'Ablation benchmark proving a 51% RMSE reduction when fusing satellite, GHG, and ocean telemetry with ERA5.',
  },
  {
    id: 'exp-diff-05',
    name: 'ClimaDiff-Ensemble',
    architecture: 'Conditional Latent Diffusion Probabilistic Forecaster',
    fusionStrategy: 'Late Fusion',
    modalities: ['satellite_imagery', 'era5_reanalysis', 'ghg_concentrations', 'ocean_sst'],
    targetRegion: 'global',
    scenario: 'SSP1-2.6',
    status: 'queued',
    rmse: 0.26,
    mae: 0.19,
    r2: 0.959,
    crps: 0.12,
    epochsCompleted: 0,
    totalEpochs: 150,
    author: 'Alibek S.',
    updatedAt: '2026-12-14T09:15:00Z',
    notes:
      'Scheduled ensemble run for probabilistic extreme-heatwave tail calibration under SSP1-2.6.',
  },
];

export interface ForecastYearPoint {
  year: number;
  observed: number | null;
  multimodalMean: number;
  ciLower: number;
  ciUpper: number;
  baselineUnimodal: number;
  co2Ppm: number;
  precipAnomalyPct: number;
}

export interface ModalityAttentionWeight {
  modality: ClimateModality;
  labelEn: string;
  labelRu: string;
  weightPct: number;
}

export interface SpatialAnomalyCell {
  zone: string;
  latLon: string;
  anomalyC: number;
  confidencePct: number;
}

const REGION_MULTIPLIER: Record<ClimateRegion, number> = {
  central_asia: 1.28,
  global: 1.0,
  arctic: 2.15,
  eurasia: 1.38,
};

const SCENARIO_SLOPE: Record<ClimateScenario, number> = {
  'SSP1-2.6': 0.018,
  'SSP2-4.5': 0.036,
  'SSP5-8.5': 0.068,
};

export function buildForecastSeries(
  region: ClimateRegion,
  scenario: ClimateScenario,
  modelId: string
): {
  series: ForecastYearPoint[];
  attentionWeights: ModalityAttentionWeight[];
  spatialCells: SpatialAnomalyCell[];
  metrics: {
    rmse: number;
    mae: number;
    r2: number;
    crps: number;
    horizon2050AnomalyC: number;
    skillGainPct: number;
  };
} {
  const regionMult = REGION_MULTIPLIER[region];
  const slope = SCENARIO_SLOPE[scenario];
  const isBaseline = modelId === 'exp-base-04';
  const modelBias = modelId === 'exp-pinn-03' ? -0.04 : modelId === 'exp-gnn-02' ? 0.05 : 0;

  const series: ForecastYearPoint[] = [];
  for (let year = 2015; year <= 2050; year += 1) {
    const t = year - 2015;
    const oscillation = Math.sin(t * 0.85) * 0.09 + Math.cos(t * 0.42) * 0.05;
    const baseTrend = (0.92 + t * slope * (year > 2026 ? 1.06 : 0.85)) * regionMult;
    const multimodalMean = Number((baseTrend + oscillation + modelBias).toFixed(2));
    const spread = Number((0.08 + Math.max(0, year - 2025) * 0.014 * regionMult).toFixed(2));
    const baselineNoise = Math.sin(t * 1.35) * 0.16 + (year > 2026 ? (year - 2026) * 0.012 : 0);
    const baselineUnimodal = Number((multimodalMean + baselineNoise).toFixed(2));

    series.push({
      year,
      observed: year <= 2025 ? Number((multimodalMean + Math.sin(t * 1.7) * 0.05).toFixed(2)) : null,
      multimodalMean: isBaseline ? baselineUnimodal : multimodalMean,
      ciLower: Number((multimodalMean - spread).toFixed(2)),
      ciUpper: Number((multimodalMean + spread).toFixed(2)),
      baselineUnimodal,
      co2Ppm: Math.round(401 + t * (scenario === 'SSP5-8.5' ? 4.8 : scenario === 'SSP2-4.5' ? 2.6 : 1.1)),
      precipAnomalyPct: Number(
        ((region === 'central_asia' ? -0.35 : 0.28) * t + Math.sin(t) * 2.1).toFixed(1)
      ),
    });
  }

  const attentionWeights: ModalityAttentionWeight[] = isBaseline
    ? [
        { modality: 'era5_reanalysis', labelEn: 'ERA5 Reanalysis', labelRu: 'Реанализ ERA5', weightPct: 100 },
        { modality: 'satellite_imagery', labelEn: 'Satellite Imagery', labelRu: 'Спутниковые снимки', weightPct: 0 },
        { modality: 'ground_stations', labelEn: 'Ground Stations', labelRu: 'Метеостанции', weightPct: 0 },
        { modality: 'ghg_concentrations', labelEn: 'GHG Concentrations', labelRu: 'Концентрации ПГ', weightPct: 0 },
        { modality: 'ocean_sst', labelEn: 'Oceanic SST/ENSO', labelRu: 'ТПО океана / ENSO', weightPct: 0 },
      ]
    : [
        {
          modality: 'satellite_imagery',
          labelEn: 'Satellite Imagery',
          labelRu: 'Спутниковые снимки',
          weightPct: region === 'arctic' ? 34 : 29,
        },
        {
          modality: 'era5_reanalysis',
          labelEn: 'ERA5 Reanalysis',
          labelRu: 'Реанализ ERA5',
          weightPct: 26,
        },
        {
          modality: 'ghg_concentrations',
          labelEn: 'GHG Concentrations',
          labelRu: 'Концентрации ПГ',
          weightPct: scenario === 'SSP5-8.5' ? 23 : 19,
        },
        {
          modality: 'ground_stations',
          labelEn: 'Ground Stations',
          labelRu: 'Метеостанции',
          weightPct: region === 'central_asia' ? 16 : 12,
        },
        {
          modality: 'ocean_sst',
          labelEn: 'Oceanic SST/ENSO',
          labelRu: 'ТПО океана / ENSO',
          weightPct: region === 'arctic' ? 9 : 14,
        },
      ];

  const zoneTemplates: Record<ClimateRegion, Array<{ zone: string; latLon: string; delta: number }>> = {
    central_asia: [
      { zone: 'Astana / North KZ', latLon: '51.1°N 71.4°E', delta: 0.12 },
      { zone: 'Almaty / Tian Shan', latLon: '43.2°N 76.9°E', delta: 0.04 },
      { zone: 'Aral Sea Basin', latLon: '45.0°N 59.6°E', delta: 0.34 },
      { zone: 'Caspian Lowland', latLon: '46.5°N 51.8°E', delta: 0.18 },
      { zone: 'Karaganda Steppe', latLon: '49.8°N 73.1°E', delta: 0.15 },
      { zone: 'Turkestan / South', latLon: '43.3°N 68.3°E', delta: 0.27 },
      { zone: 'Altai Foothills', latLon: '49.9°N 82.6°E', delta: -0.05 },
      { zone: 'Kyzylkum Desert', latLon: '42.4°N 63.5°E', delta: 0.39 },
    ],
    global: [
      { zone: 'Northern Hemisphere Land', latLon: '45°N', delta: 0.32 },
      { zone: 'Equatorial Pacific', latLon: '0° 150°W', delta: -0.18 },
      { zone: 'Mediterranean Basin', latLon: '39°N 18°E', delta: 0.25 },
      { zone: 'Amazonia', latLon: '3°S 60°W', delta: 0.19 },
      { zone: 'Siberia Boreal', latLon: '62°N 105°E', delta: 0.48 },
      { zone: 'Sub-Saharan Sahel', latLon: '14°N 10°E', delta: 0.29 },
      { zone: 'Southern Ocean', latLon: '60°S', delta: -0.24 },
      { zone: 'East Asia Monsoon', latLon: '32°N 118°E', delta: 0.11 },
    ],
    arctic: [
      { zone: 'Barents Sea', latLon: '75°N 40°E', delta: 0.62 },
      { zone: 'Svalbard', latLon: '78°N 16°E', delta: 0.54 },
      { zone: 'Laptev Sea', latLon: '76°N 125°E', delta: 0.45 },
      { zone: 'Greenland Ice Sheet', latLon: '72°N 40°W', delta: 0.22 },
      { zone: 'Beaufort Gyre', latLon: '74°N 145°W', delta: 0.31 },
      { zone: 'Kara Sea', latLon: '74°N 70°E', delta: 0.49 },
      { zone: 'Chukchi Shelf', latLon: '70°N 172°W', delta: 0.36 },
      { zone: 'Canadian Archipelago', latLon: '74°N 95°W', delta: 0.28 },
    ],
    eurasia: [
      { zone: 'Western Siberia', latLon: '59°N 75°E', delta: 0.35 },
      { zone: 'Volga Basin', latLon: '53°N 49°E', delta: 0.14 },
      { zone: 'Eastern Europe', latLon: '50°N 26°E', delta: 0.08 },
      { zone: 'Kazakh Uplands', latLon: '48°N 72°E', delta: 0.22 },
      { zone: 'Ural Ridge', latLon: '58°N 60°E', delta: 0.17 },
      { zone: 'Mongolian Plateau', latLon: '46°N 104°E', delta: 0.31 },
      { zone: 'Black Sea Coast', latLon: '44°N 35°E', delta: 0.12 },
      { zone: 'Far East Boreal', latLon: '54°N 132°E', delta: 0.29 },
    ],
  };

  const finalPoint = series[series.length - 1];
  const spatialCells: SpatialAnomalyCell[] = zoneTemplates[region].map((z, idx) => ({
    zone: z.zone,
    latLon: z.latLon,
    anomalyC: Number((finalPoint.multimodalMean + z.delta).toFixed(2)),
    confidencePct: isBaseline ? 81 - (idx % 4) * 2 : 95 - (idx % 3) * 2,
  }));

  const rmse = isBaseline ? 0.49 : modelId === 'exp-pinn-03' ? 0.28 : modelId === 'exp-gnn-02' ? 0.31 : 0.24;
  const mae = Number((rmse * 0.75).toFixed(2));
  const r2 = isBaseline ? 0.892 : Number((0.972 - rmse * 0.06).toFixed(3));
  const crps = Number((rmse * 0.58).toFixed(2));
  const skillGainPct = isBaseline ? 0 : Math.round(((0.49 - rmse) / 0.49) * 100);

  return {
    series,
    attentionWeights,
    spatialCells,
    metrics: {
      rmse,
      mae,
      r2,
      crps,
      horizon2050AnomalyC: finalPoint.multimodalMean,
      skillGainPct,
    },
  };
}
