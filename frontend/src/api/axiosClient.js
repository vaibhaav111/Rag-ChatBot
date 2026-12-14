import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'beebot_api_token';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
});

// Attach the API key header to every request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers = config.headers || {};
    config.headers['X-API-Key'] = token;
  }
  return config;
});

// Normalize errors so components can show a clean message.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Something went wrong. Please try again.';

    if (error.response) {
      // Server responded with a non-2xx status
      const data = error.response.data;
      message =
        (data && (data.detail || data.message)) ||
        `Request failed with status ${error.response.status}`;
      if (error.response.status === 401 || error.response.status === 403) {
        message = 'Authentication failed. Check your API token in Settings.';
      }
    } else if (error.request) {
      // Request was made but no response received
      message = `Could not reach the API at ${BASE_URL}. Is the backend running?`;
    }

    return Promise.reject({ ...error, friendlyMessage: message });
  }
);

export default apiClient;
