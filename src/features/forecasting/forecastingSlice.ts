import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClimateRegion, ClimateScenario } from '@/shared/types/common';
import { forecastingApi } from './forecastingApi';
import { ForecastingState, ForecastQuery } from './forecastingTypes';

const initialState: ForecastingState = {
  region: 'central_asia',
  scenario: 'SSP2-4.5',
  modelId: 'exp-cmft-01',
  showConfidenceBand: true,
  showUnimodalBaseline: true,
  data: null,
  status: 'idle',
  error: null,
};

export const fetchClimateForecast = createAsyncThunk(
  'forecasting/fetchClimateForecast',
  async (query: ForecastQuery) => forecastingApi.fetchForecast(query)
);

const forecastingSlice = createSlice({
  name: 'forecasting',
  initialState,
  reducers: {
    setForecastRegion: (state, action: PayloadAction<ClimateRegion>) => {
      state.region = action.payload;
    },
    setForecastScenario: (state, action: PayloadAction<ClimateScenario>) => {
      state.scenario = action.payload;
    },
    setForecastModel: (state, action: PayloadAction<string>) => {
      state.modelId = action.payload;
    },
    toggleConfidenceBand: (state) => {
      state.showConfidenceBand = !state.showConfidenceBand;
    },
    toggleUnimodalBaseline: (state) => {
      state.showUnimodalBaseline = !state.showUnimodalBaseline;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClimateForecast.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchClimateForecast.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchClimateForecast.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch multimodal forecast';
      });
  },
});

export const {
  setForecastRegion,
  setForecastScenario,
  setForecastModel,
  toggleConfidenceBand,
  toggleUnimodalBaseline,
} = forecastingSlice.actions;

export default forecastingSlice.reducer;
