import { useEffect, useRef, useState } from 'react';
import { checkHealth } from '../api/endpoints.js';

/**
 * Polls GET /health on an interval and reports connection status.
 * status: 'checking' | 'online' | 'offline'
 */
export default function useHealthStatus(intervalMs = 30000) {
  const [status, setStatus] = useState('checking');
  const timerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        await checkHealth();
        if (!cancelled) setStatus('online');
      } catch {
        if (!cancelled) setStatus('offline');
      }
    };

    run();
    timerRef.current = setInterval(run, intervalMs);

    return () => {
      cancelled = true;
      clearInterval(timerRef.current);
    };
  }, [intervalMs]);

  return status;
}
