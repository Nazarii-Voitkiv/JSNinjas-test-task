import axios from 'axios'

const rawBase = (import.meta.env.VITE_API_URL as string | undefined) || '/'
// normalize: remove trailing slashes
const baseURL = rawBase.replace(/\/+$/, '') || '/'

// If baseURL already ends with "/api", don't prepend it to requests
export const API_PREFIX = baseURL.endsWith('/api') ? '' : '/api'
export const ASSET_BASE = baseURL.replace(/\/?api\/?$/, '') || baseURL

export function resolveAssetUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined
  if (/^https?:\/\//i.test(url)) return url
  if (url.startsWith('/')) return `${ASSET_BASE}${url}`
  return `${ASSET_BASE}/${url}`
}

export const api = axios.create({ baseURL })

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error?.response?.data?.message || error?.message || 'Unexpected error occurred'
    return Promise.reject(new Error(message))
  },
)
