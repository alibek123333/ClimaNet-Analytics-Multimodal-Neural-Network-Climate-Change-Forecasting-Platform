import React, { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  createExperiment,
  deleteExperiment,
  fetchExperiments,
  updateExperimentStatus,
} from './experimentsSlice';
import {
  ClimateExperiment,
  CreateExperimentPayload,
  ExperimentStatus,
} from './experimentsTypes';
import { ExperimentsPresenter } from './ExperimentsPresenter';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useI18n } from '@/shared/context/I18nContext';
import {
  setForecastModel,
  setForecastRegion,
  setForecastScenario,
} from '@/features/forecasting/forecastingSlice';
import { setActiveTab } from '@/features/settings/settingsSlice';

/**
 * Container component for Multimodal Neural Experiments feature.
 * Demonstrates decoupled cross-feature navigation to Forecasting
 * and automatic listener-driven Notifications on CRUD mutations.
 */
export const ExperimentsContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { language } = useI18n();
  const { items, status, mutationStatus, error } = useAppSelector(
    (state) => state.experiments
  );
  const authorName = useAppSelector((state) => state.auth.user?.fullName ?? 'Researcher');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ExperimentStatus | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 200);

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchExperiments());
    }
  }, [dispatch, status]);

  const filteredItems = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return items.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.architecture.toLowerCase().includes(q) ||
        item.fusionStrategy.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, debouncedSearch]);

  const handleCreate = async (payload: CreateExperimentPayload) => {
    const result = await dispatch(createExperiment({ payload, author: authorName }));
    if (createExperiment.fulfilled.match(result)) {
      setIsModalOpen(false);
    }
  };

  const handleInspectForecast = (experiment: ClimateExperiment) => {
    dispatch(setForecastModel(experiment.id));
    dispatch(setForecastRegion(experiment.targetRegion));
    dispatch(setForecastScenario(experiment.scenario));
    dispatch(setActiveTab('forecasting'));
  };

  return (
    <ExperimentsPresenter
      items={filteredItems}
      status={status}
      mutationStatus={mutationStatus}
      error={error}
      searchQuery={searchQuery}
      statusFilter={statusFilter}
      language={language}
      isModalOpen={isModalOpen}
      onSearchChange={setSearchQuery}
      onStatusFilterChange={setStatusFilter}
      onOpenModal={() => setIsModalOpen(true)}
      onCloseModal={() => setIsModalOpen(false)}
      onCreate={(payload) => void handleCreate(payload)}
      onChangeStatus={(id, nextStatus) =>
        void dispatch(updateExperimentStatus({ id, status: nextStatus }))
      }
      onDelete={(id) => void dispatch(deleteExperiment(id))}
      onInspectForecast={handleInspectForecast}
      onRetry={() => void dispatch(fetchExperiments())}
    />
  );
};
