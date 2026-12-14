import React from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setTemperatureUnit } from './settingsSlice';
import { SettingsPresenter } from './SettingsPresenter';
import { useTheme } from '@/shared/context/ThemeContext';
import { useI18n } from '@/shared/context/I18nContext';
import { useApiConfig } from '@/shared/context/ApiConfigContext';

export const SettingsContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useI18n();
  const { config, setLatencyMs, toggleSimulateError } = useApiConfig();
  const temperatureUnit = useAppSelector((state) => state.settings.temperatureUnit);

  return (
    <SettingsPresenter
      theme={theme}
      language={language}
      temperatureUnit={temperatureUnit}
      latencyMs={config.latencyMs}
      simulateError={config.simulateError}
      onToggleTheme={toggleTheme}
      onSetLanguage={setLanguage}
      onSetTemperatureUnit={(unit) => dispatch(setTemperatureUnit(unit))}
      onSetLatencyMs={setLatencyMs}
      onToggleSimulateError={toggleSimulateError}
    />
  );
};
