import type { IUser, IUserDetail, PaginatedUserResponse } from "./types"
import type { Response } from "@/types/response"
import type { UserCreateDTO, UserEditDTO } from "./schemas"
import { api } from "@/services/api"

const userService = {
  getAll: async (): Promise<Response<IUser[]>> => {
    const { data } = await api.get(`/users`)
    return data
  },

  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedUserResponse>> => {
    const { data } = await api.get(`/users/pagination`, { params })
    return data
  },

  getById: async (id: string): Promise<Response<IUserDetail>> => {
    const { data } = await api.get(`/users/${id}`)
    return data
  },

  create: async (payload: UserCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/users`, payload)
    return data
  },

  edit: async (id: string, payload: UserEditDTO): Promise<Response<null>> => {
    console.log(payload)
    const { data } = await api.put(`/users/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/users/${id}`)
    return data
  },
}

export default userService
