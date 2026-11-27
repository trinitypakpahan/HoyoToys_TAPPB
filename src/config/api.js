import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || ''
const IS_SUPABASE = BASE_URL.includes('supabase.co') || Boolean(SUPABASE_KEY)

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

apiClient.interceptors.request.use((config) => {
  if (IS_SUPABASE && SUPABASE_KEY) {
    config.headers['apikey'] = SUPABASE_KEY
    config.headers['Authorization'] = `Bearer ${SUPABASE_KEY}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let message = 'Terjadi kesalahan'
    if (error.response) {
      message = error.response.data?.message || `Server error (${error.response.status})`
    } else if (error.request) {
      message = 'Tidak dapat terhubung ke server.'
    }
    return Promise.reject({ message })
  }
)

export { apiClient, IS_SUPABASE }