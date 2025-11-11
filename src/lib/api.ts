const rawBase = String(((import.meta as any).env?.VITE_API_URL ?? (import.meta as any).env?.VITE_API_URL ?? '')).trim()
const normalizedBase = rawBase.replace(/[.\s]+$/, '').replace(/\/+$/, '')
export const API_URL: string = normalizedBase || 'http://192.168.1.3:4000'

export async function api(path: string, options: RequestInit = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    })
    if (!res.ok) {
      let msg = `Request failed: ${res.status}`
      try {
        const data = await res.json()
        if (data?.error) msg = data.error
      } catch {}
      throw new Error(msg)
    }
    return res.json()
  } catch (e: any) {
    if (e?.name === 'AbortError') throw new Error('Network timeout, please try again')
    throw new Error(e?.message || 'Network error')
  } finally {
    clearTimeout(timer)
  }
}

export const AuthAPI = {
  signup: (body: { email: string; password?: string; name?: string }) =>
    api('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  verify: (body: { email: string; otp: string }) =>
    api('/auth/verify', { method: 'POST', body: JSON.stringify(body) }),
  signin: (body: { email: string; password: string }) =>
    api('/auth/signin', { method: 'POST', body: JSON.stringify(body) }),
  google: (idToken: string) =>
    api('/auth/google', { method: 'POST', body: JSON.stringify({ idToken }) }),
  resendOtp: (email: string) =>
    api('/auth/resend-otp', { method: 'POST', body: JSON.stringify({ email }) }),
  forgot: (email: string) =>
    api('/auth/forgot', { method: 'POST', body: JSON.stringify({ email }) }),
  reset: (body: { email: string; code: string; newPassword: string }) =>
    api('/auth/reset', { method: 'POST', body: JSON.stringify(body) }),
}

export const HealthAPI = {
  ping: async () => {
    const res = await fetch(`${API_URL}/health`)
    return res.ok
  }
}
