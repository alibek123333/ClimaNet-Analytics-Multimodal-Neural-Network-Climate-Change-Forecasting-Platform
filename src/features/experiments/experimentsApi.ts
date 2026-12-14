import { simulatedRestRequest } from '@/services/apiClient';
import { INITIAL_EXPERIMENTS } from '@/services/mockData/climateDataset';
import {
  ClimateExperiment,
  CreateExperimentPayload,
  ExperimentStatus,
} from './experimentsTypes';

let inMemoryExperiments: ClimateExperiment[] = structuredClone(INITIAL_EXPERIMENTS);

export const experimentsApi = {
  fetchAll: (): Promise<ClimateExperiment[]> =>
    simulatedRestRequest('GET /api/experiments', () => inMemoryExperiments),

  create: (payload: CreateExperimentPayload, author: string): Promise<ClimateExperiment> =>
    simulatedRestRequest('POST /api/experiments', () => {
      const modalityCount = payload.modalities.length;
      const estimatedRmse = Number(
        Math.max(0.19, 0.48 - modalityCount * 0.052).toFixed(2)
      );
      const created: ClimateExperiment = {
        id: `exp-${Date.now().toString(36)}`,
        name: payload.name,
        architecture: payload.architecture,
        fusionStrategy: payload.fusionStrategy,
        modalities: payload.modalities,
        targetRegion: payload.targetRegion,
        scenario: payload.scenario,
        status: 'queued',
        rmse: estimatedRmse,
        mae: Number((estimatedRmse * 0.74).toFixed(2)),
        r2: Number(Math.min(0.979, 0.89 + modalityCount * 0.016).toFixed(3)),
        crps: Number((estimatedRmse * 0.56).toFixed(2)),
        epochsCompleted: 0,
        totalEpochs: payload.totalEpochs,
        author,
        updatedAt: new Date().toISOString(),
        notes: payload.notes,
      };
      inMemoryExperiments = [created, ...inMemoryExperiments];
      return created;
    }),

  updateStatus: (id: string, status: ExperimentStatus): Promise<ClimateExperiment> =>
    simulatedRestRequest(`PATCH /api/experiments/${id}`, () => {
      const idx = inMemoryExperiments.findIndex((item) => item.id === id);
      if (idx === -1) {
        throw new Error(`Experiment ${id} not found.`);
      }
      const existing = inMemoryExperiments[idx];
      const epochsCompleted =
        status === 'deployed' || status === 'evaluating'
          ? existing.totalEpochs
          : status === 'training'
          ? Math.max(existing.epochsCompleted, Math.round(existing.totalEpochs * 0.45))
          : existing.epochsCompleted;

      const updated: ClimateExperiment = {
        ...existing,
        status,
        epochsCompleted,
        updatedAt: new Date().toISOString(),
      };
      inMemoryExperiments[idx] = updated;
      return updated;
    }),

  remove: (id: string): Promise<string> =>
    simulatedRestRequest(`DELETE /api/experiments/${id}`, () => {
      inMemoryExperiments = inMemoryExperiments.filter((item) => item.id !== id);
      return id;
    }),

  resetMockStore: (): void => {
    inMemoryExperiments = structuredClone(INITIAL_EXPERIMENTS);
  },
};
