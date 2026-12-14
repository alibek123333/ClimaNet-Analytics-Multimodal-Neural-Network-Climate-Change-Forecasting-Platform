import React from 'react';
import { LineChart, Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { AsyncStatus, Language } from '@/shared/types/common';
import {
  ClimateExperiment,
  CreateExperimentPayload,
  ExperimentStatus,
} from './experimentsTypes';
import { AsyncStateView } from '@/shared/components/AsyncStateView';
import { Card } from '@/shared/components/Card';
import { StatusBadge, BadgeTone } from '@/shared/components/StatusBadge';
import { CreateExperimentModal } from './CreateExperimentModal';
import { formatModalityLabel, formatRegionLabel } from '@/shared/utils/formatters';

interface ExperimentsPresenterProps {
  items: ClimateExperiment[];
  status: AsyncStatus;
  mutationStatus: AsyncStatus;
  error: string | null;
  searchQuery: string;
  statusFilter: ExperimentStatus | 'all';
  language: Language;
  isModalOpen: boolean;
  onSearchChange: (q: string) => void;
  onStatusFilterChange: (s: ExperimentStatus | 'all') => void;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onCreate: (payload: CreateExperimentPayload) => void;
  onChangeStatus: (id: string, status: ExperimentStatus) => void;
  onDelete: (id: string) => void;
  onInspectForecast: (experiment: ClimateExperiment) => void;
  onRetry: () => void;
}

const STATUS_TONE: Record<ExperimentStatus, BadgeTone> = {
  deployed: 'success',
  training: 'info',
  evaluating: 'purple',
  queued: 'warning',
  archived: 'neutral',
};

export const ExperimentsPresenter: React.FC<ExperimentsPresenterProps> = ({
  items,
  status,
  mutationStatus,
  error,
  searchQuery,
  statusFilter,
  language,
  isModalOpen,
  onSearchChange,
  onStatusFilterChange,
  onOpenModal,
  onCloseModal,
  onCreate,
  onChangeStatus,
  onDelete,
  onInspectForecast,
  onRetry,
}) => (
  <>
    <AsyncStateView status={status} error={error} onRetry={onRetry}>
      <Card
        title="Multimodal Neural Architecture Registry"
        subtitle="Status changes and new models automatically notify the Alerts module and sync Dashboard KPIs"
        actions={
          <>
            <button type="button" className="btn btn-sm" onClick={onRetry}>
              <RefreshCw size={14} />
              Sync
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenModal}>
              <Plus size={14} />
              New Neural Model
            </button>
          </>
        }
      >
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 34 }}
              placeholder="Filter by model name, fusion strategy, or architecture..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(['all', 'deployed', 'training', 'evaluating', 'queued', 'archived'] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : ''}`}
                  onClick={() => onStatusFilterChange(st)}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Model & Architecture</th>
                <th>Modalities</th>
                <th>Target / Scenario</th>
                <th>RMSE / R²</th>
                <th>Lifecycle Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((exp) => (
                <tr key={exp.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{exp.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                      {exp.architecture}
                    </div>
                    <div style={{ marginTop: 5 }}>
                      <StatusBadge label={exp.fusionStrategy} tone="purple" />
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxWidth: 260 }}>
                      {exp.modalities.map((mod) => (
                        <StatusBadge
                          key={mod}
                          label={formatModalityLabel(mod, language)}
                          tone="neutral"
                        />
                      ))}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{formatRegionLabel(exp.targetRegion, language)}</div>
                    <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                      {exp.scenario} · {exp.epochsCompleted}/{exp.totalEpochs} ep
                    </div>
                  </td>
                  <td className="mono">
                    <div style={{ fontWeight: 600 }}>{exp.rmse.toFixed(2)}°C</div>
                    <div style={{ fontSize: 11.5, color: 'var(--status-success)' }}>
                      R² {exp.r2.toFixed(3)} · CRPS {exp.crps.toFixed(2)}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <StatusBadge label={exp.status.toUpperCase()} tone={STATUS_TONE[exp.status]} />
                      <select
                        aria-label={`Change status for ${exp.name}`}
                        className="select"
                        style={{ padding: '4px 8px', fontSize: 12 }}
                        value={exp.status}
                        disabled={mutationStatus === 'loading'}
                        onChange={(e) =>
                          onChangeStatus(exp.id, e.target.value as ExperimentStatus)
                        }
                      >
                        <option value="queued">queued</option>
                        <option value="training">training</option>
                        <option value="evaluating">evaluating</option>
                        <option value="deployed">deployed</option>
                        <option value="archived">archived</option>
                      </select>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => onInspectForecast(exp)}
                        title="Open this model in Climate Forecasting"
                      >
                        <LineChart size={13} />
                        Forecast
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDelete(exp.id)}
                        aria-label={`Delete ${exp.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 28, color: 'var(--text-secondary)' }}>
                    No neural network experiments match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </AsyncStateView>

    <CreateExperimentModal
      isOpen={isModalOpen}
      isSubmitting={mutationStatus === 'loading'}
      onClose={onCloseModal}
      onSubmit={onCreate}
    />
  </>
);
