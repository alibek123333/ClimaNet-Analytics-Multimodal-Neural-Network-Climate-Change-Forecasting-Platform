import {
  AsyncStatus,
  ClimateModality,
  ClimateRegion,
  ClimateScenario,
} from '@/shared/types/common';

export type ExperimentStatus =
  | 'deployed'
  | 'training'
  | 'evaluating'
  | 'queued'
  | 'archived';

export type FusionStrategy =
  | 'Cross-Attention'
  | 'Late Fusion'
  | 'Hierarchical GNN'
  | 'Physics-Guided'
  | 'Unimodal Baseline';

export interface ClimateExperiment {
  id: string;
  name: string;
  architecture: string;
  fusionStrategy: FusionStrategy;
  modalities: ClimateModality[];
  targetRegion: ClimateRegion;
  scenario: ClimateScenario;
  status: ExperimentStatus;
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

export interface CreateExperimentPayload {
  name: string;
  architecture: string;
  fusionStrategy: FusionStrategy;
  modalities: ClimateModality[];
  targetRegion: ClimateRegion;
  scenario: ClimateScenario;
  totalEpochs: number;
  notes: string;
}

export interface ExperimentsState {
  items: ClimateExperiment[];
  status: AsyncStatus;
  mutationStatus: AsyncStatus;
  error: string | null;
  selectedId: string | null;
}
