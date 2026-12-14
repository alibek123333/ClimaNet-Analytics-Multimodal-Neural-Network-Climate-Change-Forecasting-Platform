import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ApiRuntimeConfig } from '@/shared/types/common';
import { getApiRuntimeConfig, setApiRuntimeConfig } from '@/services/apiClient';

interface ApiConfigContextValue {
  config: ApiRuntimeConfig;
  setLatencyMs: (ms: number) => void;
  setSimulateError: (enabled: boolean) => void;
  toggleSimulateError: () => void;
}

const ApiConfigContext = createContext<ApiConfigContextValue | null>(null);

export const ApiConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<ApiRuntimeConfig>(() => getApiRuntimeConfig());

  useEffect(() => {
    setApiRuntimeConfig(config);
  }, [config]);

  const value = useMemo<ApiConfigContextValue>(
    () => ({
      config,
      setLatencyMs: (latencyMs: number) => {
        setApiRuntimeConfig({ latencyMs });
        setConfig((prev) => ({ ...prev, latencyMs }));
      },
      setSimulateError: (simulateError: boolean) => {
        setApiRuntimeConfig({ simulateError });
        setConfig((prev) => ({ ...prev, simulateError }));
      },
      toggleSimulateError: () => {
        setConfig((prev) => {
          const next = !prev.simulateError;
          setApiRuntimeConfig({ simulateError: next });
          return { ...prev, simulateError: next };
        });
      },
    }),
    [config]
  );

  return <ApiConfigContext.Provider value={value}>{children}</ApiConfigContext.Provider>;
};

export function useApiConfig(): ApiConfigContextValue {
  const ctx = useContext(ApiConfigContext);
  if (!ctx) {
    throw new Error('useApiConfig must be used within ApiConfigProvider');
  }
  return ctx;
}
