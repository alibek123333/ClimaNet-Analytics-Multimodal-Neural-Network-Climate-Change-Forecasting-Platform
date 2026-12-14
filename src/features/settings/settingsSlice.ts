import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NavigationTab, TemperatureUnit } from '@/shared/types/common';

export interface SettingsState {
  activeTab: NavigationTab;
  temperatureUnit: TemperatureUnit;
  autoRefreshEnabled: boolean;
}

const initialState: SettingsState = {
  activeTab: 'dashboard',
  temperatureUnit: 'C',
  autoRefreshEnabled: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<NavigationTab>) => {
      state.activeTab = action.payload;
    },
    setTemperatureUnit: (state, action: PayloadAction<TemperatureUnit>) => {
      state.temperatureUnit = action.payload;
    },
    toggleAutoRefresh: (state) => {
      state.autoRefreshEnabled = !state.autoRefreshEnabled;
    },
  },
});

export const { setActiveTab, setTemperatureUnit, toggleAutoRefresh } = settingsSlice.actions;
export default settingsSlice.reducer;
