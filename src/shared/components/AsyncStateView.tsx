import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { AsyncStatus } from '@/shared/types/common';
import { useI18n } from '@/shared/context/I18nContext';

interface AsyncStateViewProps {
  status: AsyncStatus;
  error: string | null;
  onRetry?: () => void;
  skeletonHeight?: number;
  children: React.ReactNode;
}

/**
 * Unified async state presenter guaranteeing consistent Loading, Error,
 * and Success views across all independent feature modules.
 */
export const AsyncStateView: React.FC<AsyncStateViewProps> = ({
  status,
  error,
  onRetry,
  skeletonHeight = 220,
  children,
}) => {
  const { t } = useI18n();

  if (status === 'loading') {
    return (
      <div className="card" role="status" aria-live="polite">
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-secondary)' }}>
          {t('loading')}
        </p>
        <div style={{ display: 'grid', gap: 12 }}>
          <div className="skeleton" style={{ height: 22, width: '42%' }} />
          <div className="skeleton" style={{ height: skeletonHeight, width: '100%' }} />
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="error-panel" role="alert">
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <AlertTriangle size={20} color="var(--status-danger)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ display: 'block', fontSize: 14, color: 'var(--status-danger)' }}>
              Asynchronous Request Failed
            </strong>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-primary)' }}>
              {error ?? 'Unexpected network or inference error occurred.'}
            </p>
          </div>
        </div>
        {onRetry && (
          <button type="button" className="btn btn-danger" onClick={onRetry}>
            <RefreshCw size={14} />
            {t('retry')}
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
};
