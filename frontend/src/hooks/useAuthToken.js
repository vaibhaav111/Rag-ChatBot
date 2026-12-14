import { useCallback, useState } from 'react';
import { TOKEN_STORAGE_KEY } from '../api/axiosClient.js';

export default function useAuthToken() {
  const [token, setTokenState] = useState(
    () => localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  );

  const setToken = useCallback((value) => {
    if (value) {
      localStorage.setItem(TOKEN_STORAGE_KEY, value);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    setTokenState(value || '');
  }, []);

  return [token, setToken];
}
