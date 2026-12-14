import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { notificationsApi } from './notificationsApi';
import {
  NotificationSeverity,
  NotificationsState,
  SystemNotification,
} from './notificationsTypes';

const initialState: NotificationsState = {
  items: [],
  status: 'idle',
  error: null,
  filterSeverity: 'all',
};

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchAll',
  async () => notificationsApi.fetchAll()
);

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    pushNotification: (state, action: PayloadAction<Omit<SystemNotification, 'id' | 'timestamp' | 'read'>>) => {
      state.items.unshift({
        ...action.payload,
        id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        read: false,
      });
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const target = state.items.find((n) => n.id === action.payload);
      if (target) target.read = true;
    },
    markAllNotificationsRead: (state) => {
      state.items.forEach((n) => {
        n.read = true;
      });
    },
    dismissNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
    setSeverityFilter: (state, action: PayloadAction<NotificationSeverity | 'all'>) => {
      state.filterSeverity = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Preserve any runtime cross-feature alerts already pushed before initial fetch
        const existingIds = new Set(action.payload.map((i) => i.id));
        const runtimeOnly = state.items.filter((i) => !existingIds.has(i.id));
        state.items = [...runtimeOnly, ...action.payload];
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load alerts';
      });
  },
});

export const {
  pushNotification,
  markNotificationRead,
  markAllNotificationsRead,
  dismissNotification,
  setSeverityFilter,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
