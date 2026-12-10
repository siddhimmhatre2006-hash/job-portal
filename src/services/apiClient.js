import { API_CONFIG } from '../config/api';

export async function apiRequest(path, { method = 'GET', body, token, timeoutMs = API_CONFIG.timeoutMs } = {}) {
  if (!API_CONFIG.baseUrl) throw new Error('Backend URL is not configured. Set VITE_API_BASE_URL.');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        ...(body && !(body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    });
    if (response.status === 401) throw new Error('Your session has expired. Please sign in again.');
    if (!response.ok) throw new Error(`Request failed (${response.status}). Please try again.`);
    return response.status === 204 ? null : response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The request timed out. Check your connection and try again.');
    if (error instanceof TypeError) throw new Error('Could not reach the service. Check your connection and backend CORS settings.');
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
