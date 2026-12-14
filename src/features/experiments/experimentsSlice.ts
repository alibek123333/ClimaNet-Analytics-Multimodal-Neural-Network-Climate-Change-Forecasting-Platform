import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { experimentsApi } from './experimentsApi';
import {
  CreateExperimentPayload,
  ExperimentsState,
  ExperimentStatus,
} from './experimentsTypes';

const initialState: ExperimentsState = {
  items: [],
  status: 'idle',
  mutationStatus: 'idle',
  error: null,
  selectedId: null,
};

export const fetchExperiments = createAsyncThunk(
  'experiments/fetchAll',
  async () => experimentsApi.fetchAll()
);

export const createExperiment = createAsyncThunk(
  'experiments/create',
  async ({ payload, author }: { payload: CreateExperimentPayload; author: string }) =>
    experimentsApi.create(payload, author)
);

export const updateExperimentStatus = createAsyncThunk(
  'experiments/updateStatus',
  async ({ id, status }: { id: string; status: ExperimentStatus }) =>
    experimentsApi.updateStatus(id, status)
);

export const deleteExperiment = createAsyncThunk(
  'experiments/delete',
  async (id: string) => experimentsApi.remove(id)
);

const experimentsSlice = createSlice({
  name: 'experiments',
  initialState,
  reducers: {
    selectExperiment: (state, action: PayloadAction<string | null>) => {
      state.selectedId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExperiments.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchExperiments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchExperiments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch neural experiments';
      })
      .addCase(createExperiment.pending, (state) => {
        state.mutationStatus = 'loading';
        state.error = null;
      })
      .addCase(createExperiment.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(createExperiment.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.error = action.error.message ?? 'Failed to register experiment';
      })
      .addCase(updateExperimentStatus.pending, (state) => {
        state.mutationStatus = 'loading';
      })
      .addCase(updateExperimentStatus.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        const index = state.items.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateExperimentStatus.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.error = action.error.message ?? 'Failed to update status';
      })
      .addCase(deleteExperiment.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items = state.items.filter((e) => e.id !== action.payload);
        if (state.selectedId === action.payload) {
          state.selectedId = null;
        }
      });
  },
});

export const { selectExperiment } = experimentsSlice.actions;
export default experimentsSlice.reducer;
