import type { Response } from "@/types/response"
import type { IMenu, PaginatedMenuResponse } from "./types"
import type { MenuCreateDTO, MenuEditDTO } from "@/app/menu/schemas"
import { api } from "@/services/api"

const menuService = {
  getAll: async (): Promise<Response<IMenu[]>> => {
    const { data } = await api.get(`/menus`)
    return data
  },

  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedMenuResponse>> => {
    const { data } = await api.get(`/menus/pagination`, {
      params,
    })
    return data
  },

  getById: async (id: string): Promise<Response<IMenu>> => {
    const { data } = await api.get(`/menus/${id}/detail`)
    return data
  },

  create: async (payload: MenuCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/menus`, payload)
    return data
  },

  edit: async (id: string, payload: MenuEditDTO): Promise<Response<null>> => {
    const { data } = await api.put(`/menus/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/menus/${id}`)
    return data
  },
}

export default menuService
