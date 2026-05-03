import axios from "axios"

const baseUrl = import.meta.env.VITE_BACKEND_URL

export const api = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // ← skip kalau yang gagal adalah refresh endpoint itu sendiri
    if (originalRequest.url?.includes("/auth/refresh-token")) {
      window.location.href = "/auth/login"
      return Promise.reject(error)
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        await api.post("/auth/refresh-token")
        originalRequest.withCredentials = true
        return api(originalRequest)
      } catch (refreshError) {
        window.location.href = "/auth/login"
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)
