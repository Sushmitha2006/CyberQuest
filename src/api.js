const API = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export async function request(path, options = {}) {
  const token = localStorage.getItem('cq-token')
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  })
  const data = response.status === 204 ? null : await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || data.error || 'Request failed')
  return data
}
