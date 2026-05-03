import type { LoginDTO } from "./schemas"
import type { Response } from "@/types/response"
import type { IUser } from "../user/types"
import { api } from "@/services/api"

const authService = {
  login: async (
    payload: LoginDTO
  ): Promise<
    Response<{
      accessToken: string
      user: IUser & {
        roles: string[]
      }
    }>
  > => {
    const { data } = await api.post(`/auth/login`, payload)
    return data
  },

  getMe: async (): Promise<Response<IUser & { roles: string[] }>> => {
    const { data } = await api.get(`/auth/me`)
    return data
  },

  refreshToken: async (): Promise<Response<{ accessToken: string }>> => {
    const { data } = await api.post(`/auth/refresh-token`)
    return data
  },

  logout: async (): Promise<Response<null>> => {
    const { data } = await api.post(
      `/auth/logout`,
      {},
      { withCredentials: true }
    )
    return data
  },
}

export default authService
