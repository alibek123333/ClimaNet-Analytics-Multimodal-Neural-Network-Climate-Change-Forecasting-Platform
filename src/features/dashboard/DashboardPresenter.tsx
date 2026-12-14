import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Cpu,
  Database,
  Globe,
  RefreshCw,
  Satellite,
  TrendingDown,
} from 'lucide-react';
import {
  AsyncStatus,
  Language,
  NavigationTab,
  TemperatureUnit,
} from '@/shared/types/common';
import { DashboardSummary } from './dashboardTypes';
import { AsyncStateView } from '@/shared/components/AsyncStateView';
import { Card } from '@/shared/components/Card';
import { MetricCard } from '@/shared/components/MetricCard';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useTemperatureUnit } from '@/shared/hooks/useTemperatureUnit';

interface DashboardPresenterProps {
  summary: DashboardSummary | null;
  status: AsyncStatus;
  error: string | null;
  experimentsCount: number;
  unreadAlertsCount: number;
  temperatureUnit: TemperatureUnit;
  language: Language;
  onNavigate: (tab: NavigationTab) => void;
  onRetry: () => void;
}

export const DashboardPresenter: React.FC<DashboardPresenterProps> = ({
  summary,
  status,
  error,
  experimentsCount,
  unreadAlertsCount,
  temperatureUnit,
  language,
  onNavigate,
  onRetry,
}) => {
  const { formatAnomaly } = useTemperatureUnit(temperatureUnit);

  return (
    <AsyncStateView status={status} error={error} onRetry={onRetry} skeletonHeight={280}>
      {summary && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="grid-4">
            <MetricCard
              label="Central Asia 2026 Anomaly"
              value={formatAnomaly(summary.centralAsiaAnomaly2026)}
              sublabel={`Global mean: ${formatAnomaly(summary.globalTempAnomaly2026)}`}
              delta="1.28× Global Rate"
              deltaTone="danger"
              icon={<Globe size={17} />}
            />
            <MetricCard
              label="Best Multimodal RMSE"
              value={`${summary.bestMultimodalRmse.toFixed(2)} ${temperatureUnit === 'C' ? '°C' : 'K'}`}
              sublabel={`Unimodal baseline: ${summary.unimodalBaselineRmse.toFixed(2)}`}
              delta="-51% Error"
              deltaTone="success"
              icon={<TrendingDown size={17} />}
            />
            <MetricCard
              label="Registered Neural Models"
              value={`${experimentsCount}`}
              sublabel={`${unreadAlertsCount} unread telemetry alerts`}
              delta="Synced Live"
              deltaTone="info"
              icon={<Cpu size={17} />}
            />
            <MetricCard
              label="Multimodal Ingestion"
              value={`${summary.activeIngestionVolumeGb} GB/d`}
              sublabel="5 heterogeneous sensor modalities"
              delta="96.3% Avg SLA"
              deltaTone="purple"
              icon={<Database size={17} />}
            />
          </div>

          <div className="grid-main-side">
            <Card
              title="Multimodal vs. Unimodal Ablation Benchmark (RMSE)"
              subtitle="Lower RMSE indicates higher multi-decadal temperature forecasting accuracy (CMIP6 hindcast)"
              actions={
                <>
                  <button type="button" className="btn btn-sm" onClick={onRetry}>
                    <RefreshCw size={14} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onNavigate('forecasting')}
                  >
                    Open Forecaster
                    <ArrowRight size={14} />
                  </button>
                </>
              }
            >
              <div style={{ width: '100%', height: 290 }}>
                <ResponsiveContainer>
                  <BarChart data={summary.modelBenchmarks} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                    <XAxis dataKey="model" stroke="var(--text-secondary)" fontSize={11.5} />
                    <YAxis stroke="var(--text-secondary)" fontSize={12} unit="°C" />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 10,
                        fontSize: 12.5,
                      }}
                    />
                    <Bar dataKey="rmse" name="Validation RMSE (°C)" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card
              title="Dissertation Research Scope"
              subtitle="Multimodal Neural Climate Forecasting Architecture"
              actions={
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onNavigate('experiments')}
                >
                  Models
                  <ArrowRight size={13} />
                </button>
              }
            >
              <div style={{ display: 'grid', gap: 12, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                <p style={{ margin: 0 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Core Hypothesis:</strong>{' '}
                  Fusing remote sensing thermal rasters (MODIS/Sentinel-3), ERA5 atmospheric reanalysis grids, ground station series, GHG columns, and oceanic SST indices via cross-modal attention significantly reduces multi-year forecasting drift.
                </p>
                <div style={{ display: 'grid', gap: 8 }}>
                  <div style={{ padding: 10, borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Frontend Architecture Pattern</div>
                    <strong style={{ color: 'var(--text-primary)', fontSize: 12.5 }}>
                      Feature-Based + Container/Presenter + RTK Listener Bus
                    </strong>
                  </div>
                  <div style={{ padding: 10, borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Target Benchmark Region</div>
                    <strong style={{ color: 'var(--text-primary)', fontSize: 12.5 }}>
                      Central Asia / Kazakhstan & CMIP6 Global Baselines
                    </strong>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <Card
            title="Multimodal Climate Data Ingestion Pipelines"
            subtitle="Heterogeneous spatiotemporal modalities synchronized into 0.25° canonical neural input tensors"
            actions={<StatusBadge label="5 Active Modalities" tone="success" />}
          >
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Modality</th>
                    <th>Data Provider / Sensor</th>
                    <th>Spatiotemporal Resolution</th>
                    <th>Daily Volume</th>
                    <th>Completeness SLA</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.modalities.map((mod) => (
                    <tr key={mod.id}>
                      <td style={{ fontWeight: 600 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <Satellite size={15} color="var(--accent-primary)" />
                          {language === 'ru' ? mod.nameRu : mod.nameEn}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{mod.source}</td>
                      <td className="mono" style={{ fontSize: 12 }}>{mod.resolution}</td>
                      <td className="mono">{mod.recordsPerDay}</td>
                      <td className="mono">{mod.ingestionHealth.toFixed(1)}%</td>
                      <td>
                        <StatusBadge
                          label={mod.status.toUpperCase()}
                          tone={mod.status === 'online' ? 'success' : 'warning'}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </AsyncStateView>
  );
};
