const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

/**
 * Core fetch wrapper that handles base URL, network error translation,
 * JSON parsing, auth headers (ready for Phase 7), and clean HTTP errors.
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  };

  const token = localStorage.getItem('kkd_token');
  if (token) {
    headers.Authorization = `Token ${token}`;
  }

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Unable to connect to the server. Please make sure the backend is running.');
  }

  if (!response.ok) {
    let errorMessage = `Request failed (${response.status})`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.detail || errorData.message || errorMessage;
    } catch {
      // Response had no JSON body (e.g., plain text or HTML 500 error)
    }
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// --- Public Menu & Category API Helpers ---

export function fetchCategories() {
  return request('/api/categories/');
}

export function fetchMenuItems({ category = '', search = '', bestseller = false } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.append('category', category);
  if (search.trim()) params.append('search', search.trim());
  if (bestseller) params.append('bestseller', 'true');

  const queryString = params.toString();
  return request(`/api/menu/${queryString ? `?${queryString}` : ''}`);
}

export function fetchMenuItemById(id) {
  return request(`/api/menu/${id}/`);
}

export { API_BASE_URL, request };