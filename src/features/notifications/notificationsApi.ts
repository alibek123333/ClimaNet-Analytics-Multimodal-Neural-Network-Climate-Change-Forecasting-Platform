import { simulatedRestRequest } from '@/services/apiClient';
import { SystemNotification } from './notificationsTypes';

const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'ntf-01',
    title: 'ClimaFusion-Transformer v3 Converged',
    message:
      'Epoch 120 completed with validation RMSE 0.24°C (-51% vs unimodal ERA5-BiLSTM baseline) on Central Asia benchmark.',
    severity: 'success',
    source: 'experiments',
    timestamp: '2026-12-14T14:22:00Z',
    read: false,
  },
  {
    id: 'ntf-02',
    title: 'Arctic Amplification Anomaly Alert',
    message:
      'SSP5-8.5 projection exceeds +3.4°C anomaly threshold by 2042 in Barents-Kara spatial grid cells.',
    severity: 'critical',
    source: 'forecasting',
    timestamp: '2026-12-14T13:05:00Z',
    read: false,
  },
  {
    id: 'ntf-03',
    title: 'Oceanic SST/ENSO Stream Latency',
    message:
      'NOAA OISST v2.1 ingestion pipeline reported 91.5% completeness; fallback temporal interpolation active.',
    severity: 'warning',
    source: 'ingestion',
    timestamp: '2026-12-14T11:40:00Z',
    read: false,
  },
  {
    id: 'ntf-04',
    title: 'MODIS & ERA5 Temporal Alignment Synced',
    message:
      'Spatial regridding to 0.25° canonical tensor completed for 2015–2025 training split.',
    severity: 'info',
    source: 'ingestion',
    timestamp: '2026-12-13T21:10:00Z',
    read: true,
  },
];

export const notificationsApi = {
  fetchAll: (): Promise<SystemNotification[]> =>
    simulatedRestRequest('GET /api/notifications', () => INITIAL_NOTIFICATIONS),
};
