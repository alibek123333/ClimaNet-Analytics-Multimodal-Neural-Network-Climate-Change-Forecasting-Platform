import React, { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  dismissNotification,
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  setSeverityFilter,
} from './notificationsSlice';
import { NotificationsPresenter } from './NotificationsPresenter';

export const NotificationsContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, status, error, filterSeverity } = useAppSelector(
    (state) => state.notifications
  );

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchNotifications());
    }
  }, [dispatch, status]);

  const filteredItems = useMemo(
    () =>
      filterSeverity === 'all'
        ? items
        : items.filter((item) => item.severity === filterSeverity),
    [items, filterSeverity]
  );

  const unreadCount = useMemo(
    () => items.filter((item) => !item.read).length,
    [items]
  );

  return (
    <NotificationsPresenter
      items={filteredItems}
      status={status}
      error={error}
      filterSeverity={filterSeverity}
      unreadCount={unreadCount}
      onFilterChange={(sev) => dispatch(setSeverityFilter(sev))}
      onMarkRead={(id) => dispatch(markNotificationRead(id))}
      onMarkAllRead={() => dispatch(markAllNotificationsRead())}
      onDismiss={(id) => dispatch(dismissNotification(id))}
      onRetry={() => void dispatch(fetchNotifications())}
    />
  );
};
