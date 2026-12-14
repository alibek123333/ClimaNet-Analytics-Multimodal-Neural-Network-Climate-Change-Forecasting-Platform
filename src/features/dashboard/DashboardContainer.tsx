import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchDashboardSummary } from './dashboardSlice';
import { DashboardPresenter } from './DashboardPresenter';
import { setActiveTab } from '@/features/settings/settingsSlice';
import { useI18n } from '@/shared/context/I18nContext';

export const DashboardContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { language } = useI18n();
  const { summary, status, error, syncedExperimentsCount } = useAppSelector(
    (state) => state.dashboard
  );
  const experimentsItemsCount = useAppSelector((state) => state.experiments.items.length);
  const unreadAlertsCount = useAppSelector(
    (state) => state.notifications.items.filter((n) => !n.read).length
  );
  const temperatureUnit = useAppSelector((state) => state.settings.temperatureUnit);

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchDashboardSummary());
    }
  }, [dispatch, status]);

  const effectiveCount =
    experimentsItemsCount > 0 ? experimentsItemsCount : syncedExperimentsCount;

  return (
    <DashboardPresenter
      summary={summary}
      status={status}
      error={error}
      experimentsCount={effectiveCount}
      unreadAlertsCount={unreadAlertsCount}
      temperatureUnit={temperatureUnit}
      language={language}
      onNavigate={(tab) => dispatch(setActiveTab(tab))}
      onRetry={() => void dispatch(fetchDashboardSummary())}
    />
  );
};
