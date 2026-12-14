import { useCallback } from 'react';
import { TemperatureUnit } from '@/shared/types/common';

/**
 * Formats temperature anomalies (Δ°C vs ΔK are equal in magnitude,
 * while absolute baseline temperatures shift by +273.15 K).
 */
export function useTemperatureUnit(unit: TemperatureUnit) {
  const formatAnomaly = useCallback(
    (deltaC: number): string => {
      const sign = deltaC >= 0 ? '+' : '';
      return `${sign}${deltaC.toFixed(2)} ${unit === 'C' ? '°C' : 'K'}`;
    },
    [unit]
  );

  const formatAbsoluteTemp = useCallback(
    (tempC: number): string => {
      const value = unit === 'C' ? tempC : tempC + 273.15;
      return `${value.toFixed(2)} ${unit === 'C' ? '°C' : 'K'}`;
    },
    [unit]
  );

  return { unit, formatAnomaly, formatAbsoluteTemp };
}
