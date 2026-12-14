import { useCallback, useState } from 'react';

const AUTH_STORAGE_KEY = 'ragchatbot_authed_user';

/**
 * Tracks whether the person has logged in to this UI (separate from the
 * backend API key, though our simple demo login uses the same credential
 * for both). Persisted so a page refresh doesn't bounce them back to /login.
 */
export default function useAppAuth() {
  const [user, setUserState] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((userInfo) => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userInfo));
    setUserState(userInfo);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUserState(null);
  }, []);

  return { user, isAuthenticated: !!user, login, logout };
}
