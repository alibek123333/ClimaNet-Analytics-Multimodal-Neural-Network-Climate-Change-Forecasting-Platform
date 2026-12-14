import { simulatedRestRequest } from '@/services/apiClient';
import { buildForecastSeries } from '@/services/mockData/climateDataset';
import { ForecastQuery, ForecastResponse } from './forecastingTypes';

export const forecastingApi = {
  fetchForecast: (query: ForecastQuery): Promise<ForecastResponse> =>
    simulatedRestRequest(
      `GET /api/forecasts?region=${query.region}&scenario=${query.scenario}&model=${query.modelId}`,
      () => {
        const computed = buildForecastSeries(
          query.region,
          query.scenario,
          query.modelId
        );
        return {
          query,
          ...computed,
          generatedAt: new Date().toISOString(),
        };
      }
    ),
};
