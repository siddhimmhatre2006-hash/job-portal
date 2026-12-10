import { jobs as seedJobs } from '../data';
import { API_CONFIG, USE_SEED_DATA } from '../config/api';
import { apiRequest } from './apiClient';

export async function getJobs() {
  if (USE_SEED_DATA) return seedJobs;
  const result = await apiRequest(API_CONFIG.endpoints.jobs);
  return Array.isArray(result) ? result : result?.data ?? [];
}
