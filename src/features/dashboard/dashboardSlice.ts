import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { dashboardApi } from './dashboardApi';
import { DashboardState } from './dashboardTypes';

const initialState: DashboardState = {
  summary: null,
  status: 'idle',
  error: null,
  syncedExperimentsCount: 5,
};

export const fetchDashboardSummary = createAsyncThunk(
  'dashboard/fetchSummary',
  async () => dashboardApi.fetchSummary()
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    syncExperimentsCount: (state, action: PayloadAction<number>) => {
      state.syncedExperimentsCount = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardSummary.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDashboardSummary.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.summary = action.payload;
      })
      .addCase(fetchDashboardSummary.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load climate dashboard summary';
      });
  },
});

export const { syncExperimentsCount } = dashboardSlice.actions;
export default dashboardSlice.reducer;
