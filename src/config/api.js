const baseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const API_CONFIG = {
  baseUrl,
  timeoutMs: 10000,
  endpoints: { jobs: '/jobs', companies: '/companies' },
};

export const USE_SEED_DATA = import.meta.env.VITE_ENABLE_SEED_DATA !== 'false';
