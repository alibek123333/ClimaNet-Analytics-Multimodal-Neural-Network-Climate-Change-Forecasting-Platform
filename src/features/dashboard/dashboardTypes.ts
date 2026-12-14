import { AsyncStatus } from '@/shared/types/common';
import { ModalityMetadata } from '@/services/mockData/climateDataset';

export interface ModelBenchmarkPoint {
  model: string;
  rmse: number;
  r2Pct: number;
}

export interface DashboardSummary {
  globalTempAnomaly2026: number;
  centralAsiaAnomaly2026: number;
  bestMultimodalRmse: number;
  unimodalBaselineRmse: number;
  activeIngestionVolumeGb: number;
  modalities: ModalityMetadata[];
  modelBenchmarks: ModelBenchmarkPoint[];
  lastUpdated: string;
}

export interface DashboardState {
  summary: DashboardSummary | null;
  status: AsyncStatus;
  error: string | null;
  syncedExperimentsCount: number;
}
