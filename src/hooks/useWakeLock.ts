import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'bb_wakelock_v1';

function isWakeLockSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    'wakeLock' in navigator &&
    typeof navigator.wakeLock?.request === 'function'
  );
}

function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function useWakeLock(): {
  supported: boolean;
  active: boolean;
  toggle: () => Promise<void>;
} {
  const supported = isWakeLockSupported();
  const [enabled, setEnabled] = useState<boolean>(() => (supported ? readStoredPreference() : false));
  const [active, setActive] = useState(false);

  const enabledRef = useRef(enabled);
  const mountedRef = useRef(true);
  const sentinelRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // ignore storage quota/private mode errors
    }
  }, [enabled]);

  const releaseLock = useCallback(async () => {
    const current = sentinelRef.current;
    sentinelRef.current = null;
    if (mountedRef.current) {
      setActive(false);
    }
    if (current && !current.released) {
      try {
        await current.release();
      } catch {
        // ignore release errors
      }
    }
  }, []);

  const acquireLock = useCallback(async () => {
    if (!supported || !enabledRef.current) return;
    if (sentinelRef.current && !sentinelRef.current.released) {
      if (mountedRef.current) setActive(true);
      return;
    }

    if (!navigator.wakeLock) return;

    try {
      const sentinel = await navigator.wakeLock.request('screen');
      if (!mountedRef.current || !enabledRef.current) {
        try {
          await sentinel.release();
        } catch {
          // ignore
        }
        return;
      }

      sentinelRef.current = sentinel;
      setActive(true);

      const handleRelease = () => {
        if (sentinelRef.current === sentinel) {
          sentinelRef.current = null;
          if (mountedRef.current) {
            setActive(false);
          }
        }
      };
      sentinel.addEventListener('release', handleRelease);
    } catch {
      // Gracefully swallow NotAllowedError / battery-saver / hidden-tab rejections
      if (mountedRef.current) {
        setActive(false);
      }
    }
  }, [supported]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      void releaseLock();
    };
  }, [releaseLock]);

  useEffect(() => {
    if (!supported) return;

    if (!enabled) {
      void releaseLock();
      return;
    }

    if (document.visibilityState === 'visible') {
      void acquireLock();
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabledRef.current) {
        void acquireLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [supported, enabled, acquireLock, releaseLock]);

  const toggle = useCallback(async () => {
    if (!supported) return;
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    if (next) {
      await acquireLock();
    } else {
      await releaseLock();
    }
  }, [supported, acquireLock, releaseLock]);

  return { supported, active, toggle };
}
