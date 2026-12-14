import { simulatedRestRequest } from '@/services/apiClient';
import { MODALITY_CATALOG } from '@/services/mockData/climateDataset';
import { DashboardSummary } from './dashboardTypes';

export const dashboardApi = {
  fetchSummary: (): Promise<DashboardSummary> =>
    simulatedRestRequest('GET /api/dashboard/summary', () => ({
      globalTempAnomaly2026: 1.48,
      centralAsiaAnomaly2026: 1.89,
      bestMultimodalRmse: 0.24,
      unimodalBaselineRmse: 0.49,
      activeIngestionVolumeGb: 279.8,
      modalities: MODALITY_CATALOG,
      modelBenchmarks: [
        { model: 'ClimaFusion-Trans v3', rmse: 0.24, r2Pct: 96.4 },
        { model: 'ClimaDiff-Ensemble', rmse: 0.26, r2Pct: 95.9 },
        { model: 'SatERA5-PINN v2', rmse: 0.28, r2Pct: 95.5 },
        { model: 'HydroConvLSTM-GNN', rmse: 0.31, r2Pct: 94.8 },
        { model: 'ERA5-BiLSTM (Base)', rmse: 0.49, r2Pct: 89.2 },
      ],
      lastUpdated: new Date().toISOString(),
    })),
};
