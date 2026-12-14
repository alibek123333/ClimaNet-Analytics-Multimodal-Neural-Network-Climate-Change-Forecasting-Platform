import { useCallback, useState } from 'react';

/**
 * Reusable hook to track manual retries and trigger controlled re-fetches
 * across asynchronous feature containers.
 */
export function useAsyncRetry(onRetryAction: () => void) {
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1);
    onRetryAction();
  }, [onRetryAction]);

  return { retryCount, retry };
}
