import React from 'react';
import { Bell, CheckCheck, RefreshCw, Trash2 } from 'lucide-react';
import { AsyncStatus } from '@/shared/types/common';
import { NotificationSeverity, SystemNotification } from './notificationsTypes';
import { AsyncStateView } from '@/shared/components/AsyncStateView';
import { Card } from '@/shared/components/Card';
import { StatusBadge, BadgeTone } from '@/shared/components/StatusBadge';
import { formatRelativeTime } from '@/shared/utils/formatters';

interface NotificationsPresenterProps {
  items: SystemNotification[];
  status: AsyncStatus;
  error: string | null;
  filterSeverity: NotificationSeverity | 'all';
  unreadCount: number;
  onFilterChange: (severity: NotificationSeverity | 'all') => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onRetry: () => void;
}

const SEVERITY_TONE: Record<NotificationSeverity, BadgeTone> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  critical: 'danger',
};

export const NotificationsPresenter: React.FC<NotificationsPresenterProps> = ({
  items,
  status,
  error,
  filterSeverity,
  unreadCount,
  onFilterChange,
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  onRetry,
}) => (
  <AsyncStateView status={status} error={error} onRetry={onRetry}>
    <Card
      title="Cross-Module Event & Anomaly Feed"
      subtitle="Automatically receives decoupled events from Neural Experiments, Auth, and Forecasting via Redux Listener Middleware"
      actions={
        <>
          <StatusBadge label={`${unreadCount} Unread`} tone={unreadCount > 0 ? 'warning' : 'success'} />
          <button type="button" className="btn btn-sm" onClick={onMarkAllRead}>
            <CheckCheck size={14} />
            Mark All Read
          </button>
          <button type="button" className="btn btn-sm" onClick={onRetry}>
            <RefreshCw size={14} />
            Refresh
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {(['all', 'critical', 'warning', 'success', 'info'] as const).map((sev) => (
          <button
            key={sev}
            type="button"
            className={`btn btn-sm ${filterSeverity === sev ? 'btn-primary' : ''}`}
            onClick={() => onFilterChange(sev)}
          >
            {sev.toUpperCase()}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '36px 16px', color: 'var(--text-secondary)' }}>
          <Bell size={28} style={{ opacity: 0.4, marginBottom: 8 }} />
          <p style={{ margin: 0, fontSize: 13.5 }}>No alerts match the selected filter.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          {items.map((item) => (
            <article
              key={item.id}
              style={{
                padding: '14px 16px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                background: item.read ? 'transparent' : 'var(--bg-surface-elevated)',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 14,
                alignItems: 'flex-start',
              }}
            >
              <div style={{ display: 'grid', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <StatusBadge label={item.severity.toUpperCase()} tone={SEVERITY_TONE[item.severity]} />
                  <StatusBadge label={`module: ${item.source}`} tone="neutral" />
                  <strong style={{ fontSize: 13.5 }}>{item.title}</strong>
                  {!item.read && (
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: 'var(--accent-primary)',
                      }}
                    />
                  )}
                </div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {item.message}
                </p>
                <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {formatRelativeTime(item.timestamp)}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                {!item.read && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onMarkRead(item.id)}
                  >
                    Read
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => onDismiss(item.id)}
                  aria-label="Dismiss alert"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </Card>
  </AsyncStateView>
);
