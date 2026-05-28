import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 12000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('refresh_token')
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: refreshToken,
          })
          localStorage.setItem('access_token', data.access)
          error.config.headers.Authorization = `Bearer ${data.access}`
          return axios(error.config)
        } catch {
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
        }
      }
    }
    return Promise.reject(error)
  },
)

export const projectsApi = {
  getAll: (params) => api.get('/projects/', { params }),
  getBySlug: (slug) => api.get(`/projects/${slug}/`),
  getFeatured: () => api.get('/projects/featured/'),
}

export const skillsApi = {
  getAll: () => api.get('/skills/'),
}

export const contactApi = {
  send: (data) => api.post('/contact/', data),
}

export const analyticsApi = {
  trackVisit: (section) => api.post('/analytics/track/', { section }),
}

export const aiApi = {
  chat: (message, history) => api.post('/accounts/ai/chat/', { message, history }),
}

export const githubApi = {
  getStats: () => api.get('/accounts/github/stats/'),
}

export default api
