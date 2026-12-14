import { ApiRuntimeConfig } from '@/shared/types/common';

/**
 * Centralized Mock REST API Client.
 * Isolates all transport concerns (simulated network delay, fault injection,
 * structured error formatting) from feature business logic and UI layers.
 */
let runtimeConfig: ApiRuntimeConfig = {
  latencyMs: 320,
  simulateError: false,
};

export function setApiRuntimeConfig(next: Partial<ApiRuntimeConfig>): void {
  runtimeConfig = { ...runtimeConfig, ...next };
}

export function getApiRuntimeConfig(): ApiRuntimeConfig {
  return { ...runtimeConfig };
}

export async function simulatedRestRequest<T>(
  endpoint: string,
  resolver: () => T,
  options?: { allowFail?: boolean; customLatencyMs?: number }
): Promise<T> {
  const delay = options?.customLatencyMs ?? runtimeConfig.latencyMs;

  await new Promise<void>((resolve) => {
    setTimeout(resolve, delay);
  });

  const shouldFail =
    (options?.allowFail ?? true) && runtimeConfig.simulateError;

  if (shouldFail) {
    throw new Error(
      `HTTP 503 Service Unavailable at ${endpoint} — Simulated multimodal inference cluster timeout. Disable "Simulate API Error" or retry.`
    );
  }

  return structuredClone(resolver());
}
