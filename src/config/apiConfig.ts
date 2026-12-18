const LOCAL_API_URL = 'http://localhost:8080/api';

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || LOCAL_API_URL,
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,

  ENDPOINTS: {
    DOCTORS: '/doctors',
    DOCTOR_BY_ID: (id: string) => `/doctors/${id}`,
    SEARCH_DOCTORS: (query: string) =>
      `/doctors?search=${encodeURIComponent(query)}`,
  },
};

export function buildURL(endpoint: string): string {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
}

export function getDefaultHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
  };
}

export async function apiRequest<T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  body?: unknown
): Promise<T> {
  try {
    const url = buildURL(endpoint);

    const options: RequestInit = {
      method,
      headers: getDefaultHeaders(),
    };

    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Erro ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Erro na requisição ${method} ${endpoint}:`, error);
    throw error;
  }
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  error?: string;
}