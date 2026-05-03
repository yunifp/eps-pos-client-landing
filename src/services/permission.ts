import type { Response } from "@/types/response"
import type {
  IPermission,
  PaginatedPermissionResponse,
} from "@/types/permission"
import type {
  PermissionCreateDTO,
  PermissionEditDTO,
} from "@/app/permissions/schemas"
import { api } from "./api"

const permissionService = {
  getAll: async (): Promise<Response<IPermission[]>> => {
    const { data } = await api.get(`/permissions`)
    return data
  },

  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedPermissionResponse>> => {
    const { data } = await api.get(`/permissions/pagination`, {
      params,
    })
    return data
  },

  getById: async (id: string): Promise<Response<IPermission>> => {
    const { data } = await api.get(`/permissions/${id}/detail`)
    return data
  },

  create: async (payload: PermissionCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/permissions`, payload)
    return data
  },

  edit: async (
    id: string,
    payload: PermissionEditDTO
  ): Promise<Response<null>> => {
    const { data } = await api.put(`/permissions/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/permissions/${id}`)
    return data
  },
}

export default permissionService
