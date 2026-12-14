import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import dashboardReducer from '@/features/dashboard/dashboardSlice';
import experimentsReducer from '@/features/experiments/experimentsSlice';
import forecastingReducer from '@/features/forecasting/forecastingSlice';
import notificationsReducer from '@/features/notifications/notificationsSlice';
import settingsReducer from '@/features/settings/settingsSlice';
import { crossFeatureListener } from './middleware/crossFeatureListener';

export const rootReducer = combineReducers({
  auth: authReducer,
  dashboard: dashboardReducer,
  experiments: experimentsReducer,
  forecasting: forecastingReducer,
  notifications: notificationsReducer,
  settings: settingsReducer,
});

export function createAppStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(crossFeatureListener.middleware),
  });
}

export const store = createAppStore();

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
