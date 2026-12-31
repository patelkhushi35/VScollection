const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://vscollection-backend.onrender.com/api' : '/api')

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('vsc-admin-token')
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(body.message || 'Something went wrong. Please try again.')
  }
  return body
}
