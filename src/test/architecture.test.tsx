import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { createAppStore } from '@/app/store';
import { AppProviders } from '@/app/AppProviders';
import { App } from '@/app/App';
import { setApiRuntimeConfig } from '@/services/apiClient';
import {
  createExperiment,
  fetchExperiments,
  updateExperimentStatus,
} from '@/features/experiments/experimentsSlice';
import { experimentsApi } from '@/features/experiments/experimentsApi';
import { fetchClimateForecast } from '@/features/forecasting/forecastingSlice';

describe('ClimaNet Modular Frontend Architecture', () => {
  beforeEach(() => {
    setApiRuntimeConfig({ latencyMs: 10, simulateError: false });
    experimentsApi.resetMockStore();
  });

  it('handles async loading, success, and error states predictably in forecasting slice', async () => {
    const store = createAppStore();

    // 1. Success path
    const okPromise = store.dispatch(
      fetchClimateForecast({
        region: 'central_asia',
        scenario: 'SSP2-4.5',
        modelId: 'exp-cmft-01',
      })
    );
    expect(store.getState().forecasting.status).toBe('loading');
    await okPromise;

    expect(store.getState().forecasting.status).toBe('succeeded');
    expect(store.getState().forecasting.data?.series.length).toBeGreaterThan(20);
    expect(store.getState().forecasting.data?.attentionWeights.length).toBe(5);

    // 2. Simulated API failure path
    setApiRuntimeConfig({ latencyMs: 5, simulateError: true });
    await store.dispatch(
      fetchClimateForecast({
        region: 'arctic',
        scenario: 'SSP5-8.5',
        modelId: 'exp-cmft-01',
      })
    );

    expect(store.getState().forecasting.status).toBe('failed');
    expect(store.getState().forecasting.error).toContain('HTTP 503');
  });

  it('demonstrates decoupled cross-feature communication via Redux Listener Middleware', async () => {
    const store = createAppStore();
    await store.dispatch(fetchExperiments());
    const initialNotifCount = store.getState().notifications.items.length;

    await store.dispatch(
      createExperiment({
        author: 'Alibek S.',
        payload: {
          name: 'KazSteppe-CrossAttn v1',
          architecture: 'Multimodal ViT + Temporal Fusion Transformer',
          fusionStrategy: 'Cross-Attention',
          modalities: ['satellite_imagery', 'era5_reanalysis', 'ground_stations'],
          targetRegion: 'central_asia',
          scenario: 'SSP2-4.5',
          totalEpochs: 100,
          notes: 'Testing cross-feature listener bus',
        },
      })
    );

    const stateAfterCreate = store.getState();
    expect(stateAfterCreate.experiments.items[0].name).toBe('KazSteppe-CrossAttn v1');
    expect(stateAfterCreate.dashboard.syncedExperimentsCount).toBe(
      stateAfterCreate.experiments.items.length
    );
    expect(stateAfterCreate.notifications.items.length).toBe(initialNotifCount + 1);
    expect(stateAfterCreate.notifications.items[0].title).toContain(
      'KazSteppe-CrossAttn v1'
    );

    // Update status also dispatches a decoupled notification
    const createdId = stateAfterCreate.experiments.items[0].id;
    await store.dispatch(updateExperimentStatus({ id: createdId, status: 'deployed' }));
    expect(store.getState().notifications.items[0].message).toContain('DEPLOYED');
  });

  it('renders application shell, navigates across independent features, and toggles fault mode', async () => {
    const store = createAppStore();
    render(
      <AppProviders customStore={store}>
        <App />
      </AppProviders>
    );

    // Dashboard loads asynchronously
    await waitFor(() => {
      expect(screen.getByText(/Multimodal vs\. Unimodal Ablation Benchmark/i)).toBeInTheDocument();
    });

    // Navigate to Neural Models & Runs
    fireEvent.click(screen.getByRole('button', { name: /Neural Models & Runs/i }));
    await waitFor(() => {
      expect(screen.getByText(/ClimaFusion-Transformer v3/i)).toBeInTheDocument();
    });

    // Enable simulated API error and navigate to Forecasting -> displays error recovery UI
    fireEvent.click(screen.getByRole('button', { name: /Simulate API Error/i }));
    fireEvent.click(screen.getByRole('button', { name: /Climate Forecasting/i }));

    await waitFor(() => {
      expect(screen.getByText(/Asynchronous Request Failed/i)).toBeInTheDocument();
    });
  });
});
