import {
  AsyncStatus,
  ClimateRegion,
  ClimateScenario,
} from '@/shared/types/common';
import {
  ForecastYearPoint,
  ModalityAttentionWeight,
  SpatialAnomalyCell,
} from '@/services/mockData/climateDataset';

export interface ForecastQuery {
  region: ClimateRegion;
  scenario: ClimateScenario;
  modelId: string;
}

export interface ForecastResponse {
  query: ForecastQuery;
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
  generatedAt: string;
}

export interface ForecastingState {
  region: ClimateRegion;
  scenario: ClimateScenario;
  modelId: string;
  showConfidenceBand: boolean;
  showUnimodalBaseline: boolean;
  data: ForecastResponse | null;
  status: AsyncStatus;
  error: string | null;
}
