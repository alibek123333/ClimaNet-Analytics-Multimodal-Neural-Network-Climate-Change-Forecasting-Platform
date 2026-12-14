import React from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, Layers, RefreshCw, Sparkles, ThermometerSun } from 'lucide-react';
import {
  AsyncStatus,
  ClimateRegion,
  ClimateScenario,
  Language,
  TemperatureUnit,
} from '@/shared/types/common';
import { ForecastResponse } from './forecastingTypes';
import { AsyncStateView } from '@/shared/components/AsyncStateView';
import { Card } from '@/shared/components/Card';
import { MetricCard } from '@/shared/components/MetricCard';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { useTemperatureUnit } from '@/shared/hooks/useTemperatureUnit';
import { formatRegionLabel } from '@/shared/utils/formatters';

export interface SelectableModelOption {
  id: string;
  name: string;
  fusionStrategy: string;
}

interface ForecastingPresenterProps {
  region: ClimateRegion;
  scenario: ClimateScenario;
  modelId: string;
  models: SelectableModelOption[];
  showConfidenceBand: boolean;
  showUnimodalBaseline: boolean;
  temperatureUnit: TemperatureUnit;
  language: Language;
  data: ForecastResponse | null;
  status: AsyncStatus;
  error: string | null;
  onRegionChange: (region: ClimateRegion) => void;
  onScenarioChange: (scenario: ClimateScenario) => void;
  onModelChange: (modelId: string) => void;
  onToggleConfidenceBand: () => void;
  onToggleUnimodalBaseline: () => void;
  onRefresh: () => void;
}

function anomalyBgColor(anomalyC: number): string {
  if (anomalyC >= 4.0) return 'rgba(239, 68, 68, 0.34)';
  if (anomalyC >= 3.0) return 'rgba(249, 115, 22, 0.28)';
  if (anomalyC >= 2.2) return 'rgba(251, 191, 36, 0.22)';
  return 'rgba(56, 189, 248, 0.18)';
}

export const ForecastingPresenter: React.FC<ForecastingPresenterProps> = ({
  region,
  scenario,
  modelId,
  models,
  showConfidenceBand,
  showUnimodalBaseline,
  temperatureUnit,
  language,
  data,
  status,
  error,
  onRegionChange,
  onScenarioChange,
  onModelChange,
  onToggleConfidenceBand,
  onToggleUnimodalBaseline,
  onRefresh,
}) => {
  const { formatAnomaly } = useTemperatureUnit(temperatureUnit);
  const unitLabel = temperatureUnit === 'C' ? 'Δ°C' : 'ΔK';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Card
        title="Inference & Scenario Control Panel"
        subtitle="Select target climate zone, CMIP6 emission pathway, and neural fusion model to trigger asynchronous inference"
        actions={
          <button type="button" className="btn btn-sm" onClick={onRefresh}>
            <RefreshCw size={14} />
            Run Inference
          </button>
        }
      >
        <div className="grid-3" style={{ marginBottom: 14 }}>
          <div>
            <label className="field-label" htmlFor="fc-model">
              Neural Network Model
            </label>
            <select
              id="fc-model"
              className="select"
              value={modelId}
              onChange={(e) => onModelChange(e.target.value)}
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.fusionStrategy})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="fc-region">
              Climate Region
            </label>
            <select
              id="fc-region"
              className="select"
              value={region}
              onChange={(e) => onRegionChange(e.target.value as ClimateRegion)}
            >
              <option value="central_asia">{formatRegionLabel('central_asia', language)}</option>
              <option value="global">{formatRegionLabel('global', language)}</option>
              <option value="arctic">{formatRegionLabel('arctic', language)}</option>
              <option value="eurasia">{formatRegionLabel('eurasia', language)}</option>
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="fc-scenario">
              IPCC CMIP6 Scenario
            </label>
            <select
              id="fc-scenario"
              className="select"
              value={scenario}
              onChange={(e) => onScenarioChange(e.target.value as ClimateScenario)}
            >
              <option value="SSP1-2.6">SSP1-2.6 (Low Emissions / Net-Zero)</option>
              <option value="SSP2-4.5">SSP2-4.5 (Intermediate Pathway)</option>
              <option value="SSP5-8.5">SSP5-8.5 (High Radiative Forcing)</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${showConfidenceBand ? 'btn-primary' : ''}`}
            onClick={onToggleConfidenceBand}
          >
            95% Confidence Interval: {showConfidenceBand ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${showUnimodalBaseline ? 'btn-primary' : ''}`}
            onClick={onToggleUnimodalBaseline}
          >
            Unimodal ERA5-BiLSTM Baseline: {showUnimodalBaseline ? 'ON' : 'OFF'}
          </button>
        </div>
      </Card>

      <AsyncStateView status={status} error={error} onRetry={onRefresh} skeletonHeight={300}>
        {data && (
          <>
            <div className="grid-4">
              <MetricCard
                label="2050 Projected Anomaly"
                value={formatAnomaly(data.metrics.horizon2050AnomalyC)}
                sublabel={`${formatRegionLabel(region, language)} · ${scenario}`}
                delta={scenario}
                deltaTone={scenario === 'SSP5-8.5' ? 'danger' : 'warning'}
                icon={<ThermometerSun size={17} />}
              />
              <MetricCard
                label="Validation RMSE"
                value={`${data.metrics.rmse.toFixed(2)} ${unitLabel}`}
                sublabel={`MAE: ${data.metrics.mae.toFixed(2)} · CRPS: ${data.metrics.crps.toFixed(2)}`}
                delta={
                  data.metrics.skillGainPct > 0
                    ? `-${data.metrics.skillGainPct}% vs baseline`
                    : 'Baseline'
                }
                deltaTone={data.metrics.skillGainPct > 0 ? 'success' : 'neutral'}
                icon={<Activity size={17} />}
              />
              <MetricCard
                label="Coefficient of Determination (R²)"
                value={data.metrics.r2.toFixed(3)}
                sublabel="Cross-validated 2015–2025 hindcast"
                delta="High Skill"
                deltaTone="info"
                icon={<Sparkles size={17} />}
              />
              <MetricCard
                label="Active Fusion Modalities"
                value={`${data.attentionWeights.filter((w) => w.weightPct > 0).length} / 5`}
                sublabel="Satellite · ERA5 · Stations · GHG · Ocean"
                delta="Cross-Attention"
                deltaTone="purple"
                icon={<Layers size={17} />}
              />
            </div>

            <div className="grid-main-side">
              <Card
                title={`Surface Temperature Anomaly Trajectory (2015–2050, ${unitLabel})`}
                subtitle="Observed historical records vs. Multimodal Neural Forecast with 95% epistemic/aleatoric uncertainty envelope"
              >
                <div style={{ width: '100%', height: 330 }}>
                  <ResponsiveContainer>
                    <ComposedChart data={data.series} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                      <XAxis dataKey="year" stroke="var(--text-secondary)" fontSize={12} />
                      <YAxis
                        stroke="var(--text-secondary)"
                        fontSize={12}
                        unit={temperatureUnit === 'C' ? '°C' : 'K'}
                      />
                      <Tooltip
                        contentStyle={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-strong)',
                          borderRadius: 10,
                          fontSize: 12.5,
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      {showConfidenceBand && (
                        <>
                          <Area
                            type="monotone"
                            dataKey="ciUpper"
                            name="95% CI Upper"
                            stroke="none"
                            fill="rgba(56, 189, 248, 0.16)"
                          />
                          <Area
                            type="monotone"
                            dataKey="ciLower"
                            name="95% CI Lower"
                            stroke="none"
                            fill="var(--bg-surface)"
                          />
                        </>
                      )}
                      <Line
                        type="monotone"
                        dataKey="observed"
                        name="Observed (2015–2025)"
                        stroke="#34d399"
                        strokeWidth={2.5}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="multimodalMean"
                        name="Multimodal Neural Forecast"
                        stroke="#38bdf8"
                        strokeWidth={2.8}
                        dot={false}
                      />
                      {showUnimodalBaseline && (
                        <Line
                          type="monotone"
                          dataKey="baselineUnimodal"
                          name="Unimodal ERA5-BiLSTM"
                          stroke="#f87171"
                          strokeWidth={1.8}
                          strokeDasharray="5 5"
                          dot={false}
                        />
                      )}
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card
                title="Cross-Modal Attention Attribution (%)"
                subtitle="Relative contribution of each climate modality to the neural representation"
              >
                <div style={{ width: '100%', height: 330 }}>
                  <ResponsiveContainer>
                    <BarChart
                      data={data.attentionWeights.map((w) => ({
                        name: language === 'ru' ? w.labelRu : w.labelEn,
                        weight: w.weightPct,
                      }))}
                      layout="vertical"
                      margin={{ top: 6, right: 20, left: 10, bottom: 6 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" />
                      <XAxis type="number" domain={[0, 100]} unit="%" stroke="var(--text-secondary)" fontSize={11.5} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={120}
                        stroke="var(--text-secondary)"
                        fontSize={11.5}
                      />
                      <Tooltip
                        contentStyle={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-strong)',
                          borderRadius: 10,
                          fontSize: 12.5,
                        }}
                      />
                      <Bar dataKey="weight" name="Attention Weight %" fill="#a78bfa" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            <Card
              title={`Spatial Sub-Region Anomaly Grid (2050 Horizon — ${formatRegionLabel(region, language)})`}
              subtitle="Downscaled regional warming hotspots inferred from fused MODIS thermal rasters & ERA5 fields"
              actions={<StatusBadge label={`Generated ${new Date(data.generatedAt).toLocaleTimeString()}`} tone="info" />}
            >
              <div className="heatmap-grid">
                {data.spatialCells.map((cell) => (
                  <div
                    key={cell.zone}
                    className="heatmap-cell"
                    style={{ background: anomalyBgColor(cell.anomalyC) }}
                  >
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>{cell.zone}</span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                      {cell.latLon}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginTop: 6,
                      }}
                    >
                      <strong className="mono" style={{ fontSize: 17 }}>
                        {formatAnomaly(cell.anomalyC)}
                      </strong>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                        {cell.confidencePct}% conf
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}
      </AsyncStateView>
    </div>
  );
};
