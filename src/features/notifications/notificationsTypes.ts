import { AsyncStatus } from '@/shared/types/common';

export type NotificationSeverity = 'info' | 'success' | 'warning' | 'critical';

export type NotificationSource =
  | 'experiments'
  | 'forecasting'
  | 'ingestion'
  | 'auth'
  | 'system';

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  severity: NotificationSeverity;
  source: NotificationSource;
  timestamp: string;
  read: boolean;
}

export interface NotificationsState {
  items: SystemNotification[];
  status: AsyncStatus;
  error: string | null;
  filterSeverity: NotificationSeverity | 'all';
}
