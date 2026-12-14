import React, { createContext, useContext, useMemo } from 'react';
import { Language } from '@/shared/types/common';
import { useLocalStorage } from '@/shared/hooks/useLocalStorage';

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    appName: 'ClimaNet Analytics',
    appSubtitle: 'Multimodal Climate Neural Lab',
    navDashboard: 'Dashboard & KPIs',
    navForecasting: 'Climate Forecasting',
    navExperiments: 'Neural Models & Runs',
    navNotifications: 'Alerts & Telemetry',
    navSettings: 'Settings & Fault Lab',
    signOut: 'Sign Out',
    signIn: 'Sign In',
    simulateError: 'Simulate API Error',
    simulateErrorOn: 'API Error Mode: ON',
    retry: 'Retry Request',
    loading: 'Fetching multimodal climate tensors...',
    dashboardTitle: 'Multimodal Climate Forecasting Overview',
    dashboardSubtitle: 'Neural network ensemble performance & real-time data stream health',
    forecastingTitle: 'Multimodal Climate Projections & Explainability',
    forecastingSubtitle: 'Compare neural fusion architectures against unimodal baselines across CMIP6 SSP scenarios',
    experimentsTitle: 'Neural Network Experiments & Pipeline Registry',
    experimentsSubtitle: 'Manage multimodal architectures, ablation runs, and deployment lifecycle',
    notificationsTitle: 'System Alerts & Cross-Module Event Log',
    notificationsSubtitle: 'Automated anomaly alerts and model lifecycle events via Redux listener middleware',
    settingsTitle: 'Research Workspace Settings & Async Architecture Lab',
    settingsSubtitle: 'Configure display units, locale, theme, and mock REST API fault injection',
    createExperiment: 'New Neural Model',
    inspectForecast: 'Inspect Forecast',
    markAllRead: 'Mark All Read',
    unreadAlerts: 'Unread',
  },
  ru: {
    appName: 'ClimaNet Analytics',
    appSubtitle: 'Нейросетевое прогнозирование климата',
    navDashboard: 'Дашборд и KPI',
    navForecasting: 'Прогноз климата',
    navExperiments: 'Нейросетевые модели',
    navNotifications: 'Уведомления и логи',
    navSettings: 'Настройки и API-лаб',
    signOut: 'Выйти',
    signIn: 'Войти',
    simulateError: 'Имитация ошибки API',
    simulateErrorOn: 'Сбой API: ВКЛ',
    retry: 'Повторить запрос',
    loading: 'Загрузка мультимодальных климатических данных...',
    dashboardTitle: 'Обзор нейросетевого прогнозирования климата',
    dashboardSubtitle: 'Метрики мультимодального ансамбля и статус потоков данных ДЗЗ/ERA5',
    forecastingTitle: 'Мультимодальный прогноз климата и интерпретируемость',
    forecastingSubtitle: 'Сравнение нейросетевых моделей слияния с одномодальным базовым уровнем (CMIP6 SSP)',
    experimentsTitle: 'Реестр нейросетевых моделей и экспериментов',
    experimentsSubtitle: 'Управление мультимодальными архитектурами, обучением и жизненным циклом моделей',
    notificationsTitle: 'Системные уведомления и межмодульные события',
    notificationsSubtitle: 'Алерты климатических аномалий и событий моделей через Redux Listener Middleware',
    settingsTitle: 'Настройки среды и лаборатория асинхронных состояний',
    settingsSubtitle: 'Единицы измерения, язык интерфейса, тема и симуляция задержек/сбоев REST API',
    createExperiment: 'Новая нейромодель',
    inspectForecast: 'Открыть прогноз',
    markAllRead: 'Прочитать все',
    unreadAlerts: 'Новых',
  },
};

interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useLocalStorage<Language>('climanet_lang', 'en');

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'ru' : 'en')),
      t: (key: string) => TRANSLATIONS[language][key] ?? key,
    }),
    [language, setLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
