import React, { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  fetchClimateForecast,
  setForecastModel,
  setForecastRegion,
  setForecastScenario,
  toggleConfidenceBand,
  toggleUnimodalBaseline,
} from './forecastingSlice';
import { ForecastingPresenter } from './ForecastingPresenter';
import { useI18n } from '@/shared/context/I18nContext';
import { INITIAL_EXPERIMENTS } from '@/services/mockData/climateDataset';

export const ForecastingContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { language } = useI18n();
  const {
    region,
    scenario,
    modelId,
    showConfidenceBand,
    showUnimodalBaseline,
    data,
    status,
    error,
  } = useAppSelector((state) => state.forecasting);
  const experimentItems = useAppSelector((state) => state.experiments.items);
  const temperatureUnit = useAppSelector((state) => state.settings.temperatureUnit);

  const models = useMemo(() => {
    const source = experimentItems.length > 0 ? experimentItems : INITIAL_EXPERIMENTS;
    return source.map((m) => ({
      id: m.id,
      name: m.name,
      fusionStrategy: m.fusionStrategy,
    }));
  }, [experimentItems]);

  useEffect(() => {
    void dispatch(fetchClimateForecast({ region, scenario, modelId }));
  }, [dispatch, region, scenario, modelId]);

  return (
    <ForecastingPresenter
      region={region}
      scenario={scenario}
      modelId={modelId}
      models={models}
      showConfidenceBand={showConfidenceBand}
      showUnimodalBaseline={showUnimodalBaseline}
      temperatureUnit={temperatureUnit}
      language={language}
      data={data}
      status={status}
      error={error}
      onRegionChange={(r) => dispatch(setForecastRegion(r))}
      onScenarioChange={(s) => dispatch(setForecastScenario(s))}
      onModelChange={(id) => dispatch(setForecastModel(id))}
      onToggleConfidenceBand={() => dispatch(toggleConfidenceBand())}
      onToggleUnimodalBaseline={() => dispatch(toggleUnimodalBaseline())}
      onRefresh={() => void dispatch(fetchClimateForecast({ region, scenario, modelId }))}
    />
  );
};
