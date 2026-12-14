import React, { useState } from 'react';
import {
  ClimateModality,
  ClimateRegion,
  ClimateScenario,
} from '@/shared/types/common';
import { CreateExperimentPayload, FusionStrategy } from './experimentsTypes';
import { Modal } from '@/shared/components/Modal';
import { useI18n } from '@/shared/context/I18nContext';
import { formatModalityLabel } from '@/shared/utils/formatters';

interface CreateExperimentModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateExperimentPayload) => void;
}

const ALL_MODALITIES: ClimateModality[] = [
  'satellite_imagery',
  'era5_reanalysis',
  'ground_stations',
  'ghg_concentrations',
  'ocean_sst',
];

export const CreateExperimentModal: React.FC<CreateExperimentModalProps> = ({
  isOpen,
  isSubmitting,
  onClose,
  onSubmit,
}) => {
  const { language } = useI18n();
  const [name, setName] = useState('');
  const [architecture, setArchitecture] = useState(
    'Multimodal Spatio-Temporal Cross-Attention Transformer'
  );
  const [fusionStrategy, setFusionStrategy] = useState<FusionStrategy>('Cross-Attention');
  const [targetRegion, setTargetRegion] = useState<ClimateRegion>('central_asia');
  const [scenario, setScenario] = useState<ClimateScenario>('SSP2-4.5');
  const [totalEpochs, setTotalEpochs] = useState(120);
  const [modalities, setModalities] = useState<ClimateModality[]>([
    'satellite_imagery',
    'era5_reanalysis',
    'ground_stations',
    'ghg_concentrations',
  ]);
  const [notes, setNotes] = useState('');

  const toggleModality = (mod: ClimateModality) => {
    setModalities((prev) =>
      prev.includes(mod)
        ? prev.length > 1
          ? prev.filter((item) => item !== mod)
          : prev
        : [...prev, mod]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      name: name.trim(),
      architecture: architecture.trim(),
      fusionStrategy,
      modalities,
      targetRegion,
      scenario,
      totalEpochs,
      notes:
        notes.trim() ||
        'Multimodal dissertation ablation experiment evaluating cross-modal representation alignment.',
    });
    setName('');
    setNotes('');
  };

  return (
    <Modal isOpen={isOpen} title="Register Multimodal Neural Experiment" onClose={onClose}>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
        <div>
          <label className="field-label" htmlFor="exp-name">
            Model / Experiment Name
          </label>
          <input
            id="exp-name"
            className="input"
            placeholder="e.g., SteppeFusion-ViT v4"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="field-label" htmlFor="exp-arch">
            Neural Network Backbone
          </label>
          <input
            id="exp-arch"
            className="input"
            value={architecture}
            onChange={(e) => setArchitecture(e.target.value)}
            required
          />
        </div>

        <div className="grid-3">
          <div>
            <label className="field-label" htmlFor="exp-fusion">
              Fusion Strategy
            </label>
            <select
              id="exp-fusion"
              className="select"
              value={fusionStrategy}
              onChange={(e) => setFusionStrategy(e.target.value as FusionStrategy)}
            >
              <option value="Cross-Attention">Cross-Attention</option>
              <option value="Hierarchical GNN">Hierarchical GNN</option>
              <option value="Physics-Guided">Physics-Guided</option>
              <option value="Late Fusion">Late Fusion</option>
              <option value="Unimodal Baseline">Unimodal Baseline</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="exp-region">
              Target Region
            </label>
            <select
              id="exp-region"
              className="select"
              value={targetRegion}
              onChange={(e) => setTargetRegion(e.target.value as ClimateRegion)}
            >
              <option value="central_asia">Central Asia & KZ</option>
              <option value="global">Global Mean</option>
              <option value="arctic">Arctic Zone</option>
              <option value="eurasia">Northern Eurasia</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="exp-scenario">
              CMIP6 Scenario
            </label>
            <select
              id="exp-scenario"
              className="select"
              value={scenario}
              onChange={(e) => setScenario(e.target.value as ClimateScenario)}
            >
              <option value="SSP1-2.6">SSP1-2.6</option>
              <option value="SSP2-4.5">SSP2-4.5</option>
              <option value="SSP5-8.5">SSP5-8.5</option>
            </select>
          </div>
        </div>

        <div>
          <span className="field-label">Input Climate Data Modalities ({modalities.length} selected)</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {ALL_MODALITIES.map((mod) => {
              const active = modalities.includes(mod);
              return (
                <button
                  key={mod}
                  type="button"
                  className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                  onClick={() => toggleModality(mod)}
                >
                  {formatModalityLabel(mod, language)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="exp-epochs">
              Target Epochs
            </label>
            <input
              id="exp-epochs"
              type="number"
              min={10}
              max={500}
              className="input"
              value={totalEpochs}
              onChange={(e) => setTotalEpochs(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="exp-notes">
              Hypothesis / Notes
            </label>
            <input
              id="exp-notes"
              className="input"
              placeholder="Ablation focus or loss term..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Registering...' : 'Create Experiment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
