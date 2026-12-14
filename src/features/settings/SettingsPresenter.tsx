import React from 'react';
import { AlertTriangle, Globe, Moon, Sliders, Sun, Thermometer } from 'lucide-react';
import { Language, TemperatureUnit } from '@/shared/types/common';
import { ThemeMode } from '@/shared/context/ThemeContext';
import { Card } from '@/shared/components/Card';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { AuthProfileContainer } from '@/features/auth/AuthContainer';

interface SettingsPresenterProps {
  theme: ThemeMode;
  language: Language;
  temperatureUnit: TemperatureUnit;
  latencyMs: number;
  simulateError: boolean;
  onToggleTheme: () => void;
  onSetLanguage: (lang: Language) => void;
  onSetTemperatureUnit: (unit: TemperatureUnit) => void;
  onSetLatencyMs: (ms: number) => void;
  onToggleSimulateError: () => void;
}

export const SettingsPresenter: React.FC<SettingsPresenterProps> = ({
  theme,
  language,
  temperatureUnit,
  latencyMs,
  simulateError,
  onToggleTheme,
  onSetLanguage,
  onSetTemperatureUnit,
  onSetLatencyMs,
  onToggleSimulateError,
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
    <div className="grid-2">
      <Card
        title="Display & Scientific Units (Context API + Redux)"
        subtitle="Changes propagate reactively across Dashboard KPIs and Climate Forecasting charts"
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 7 }}>
                {theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
                Color Theme (ThemeContext)
              </strong>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                Persisted in localStorage via custom useLocalStorage hook
              </p>
            </div>
            <button type="button" className="btn btn-sm" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Globe size={15} />
                Interface Language (I18nContext)
              </strong>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                Bilingual English / Russian support for defense presentations
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className={`btn btn-sm ${language === 'en' ? 'btn-primary' : ''}`}
                onClick={() => onSetLanguage('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`btn btn-sm ${language === 'ru' ? 'btn-primary' : ''}`}
                onClick={() => onSetLanguage('ru')}
              >
                RU
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Thermometer size={15} />
                Temperature Scale (Redux Settings Slice)
              </strong>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                Switches anomaly units between Celsius (°C) and Kelvin (K)
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className={`btn btn-sm ${temperatureUnit === 'C' ? 'btn-primary' : ''}`}
                onClick={() => onSetTemperatureUnit('C')}
              >
                Celsius (°C)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${temperatureUnit === 'K' ? 'btn-primary' : ''}`}
                onClick={() => onSetTemperatureUnit('K')}
              >
                Kelvin (K)
              </button>
            </div>
          </div>
        </div>
      </Card>

      <Card
        title="Async Architecture Fault-Injection Lab"
        subtitle="Demonstrate Loading, Error, and Retry state transitions during live evaluation"
        actions={
          <StatusBadge
            label={simulateError ? 'FAULT INJECTION ACTIVE' : 'API HEALTHY'}
            tone={simulateError ? 'danger' : 'success'}
          />
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <label className="field-label" htmlFor="api-latency" style={{ margin: 0 }}>
                <Sliders size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Simulated REST Latency
              </label>
              <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>
                {latencyMs} ms
              </span>
            </div>
            <input
              id="api-latency"
              type="range"
              min={50}
              max={2000}
              step={50}
              value={latencyMs}
              onChange={(e) => onSetLatencyMs(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface-elevated)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div>
              <strong style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={14} color="var(--status-warning)" />
                Force HTTP 503 Inference Timeout
              </strong>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-secondary)' }}>
                When enabled, any Refresh or Forecasting query triggers the AsyncStateView error recovery UI.
              </p>
            </div>
            <button
              type="button"
              className={`btn btn-sm ${simulateError ? 'btn-danger' : ''}`}
              onClick={onToggleSimulateError}
            >
              {simulateError ? 'Disable Fault' : 'Enable Fault'}
            </button>
          </div>
        </div>
      </Card>
    </div>

    <AuthProfileContainer />
  </div>
);
