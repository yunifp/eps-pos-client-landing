import type { Response } from "@/types/response"
import type { IRole, PaginatedRoleResponse } from "@/types/role"
import type { RoleCreateDTO, RoleEditDTO } from "@/app/role/schemas"
import type { RolePermission } from "@/types/permission"
import { api } from "./api"

const roleService = {
  getAll: async (): Promise<Response<IRole[]>> => {
    const { data } = await api.get(`/roles`)
    return data
  },

  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedRoleResponse>> => {
    const { data } = await api.get(`/roles/pagination`, { params })
    return data
  },

  getById: async (id: string): Promise<Response<IRole>> => {
    const { data } = await api.get(`/roles/${id}/detail`)
    return data
  },

  create: async (payload: RoleCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/roles`, payload)
    return data
  },

  edit: async (id: string, payload: RoleEditDTO): Promise<Response<null>> => {
    const { data } = await api.put(`/roles/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/roles/${id}`)
    return data
  },

  getPermissions: async (id: string): Promise<Response<RolePermission[]>> => {
    const { data } = await api.get(`/roles/${id}/permissions`)
    return data
  },

  togglePermission: async (
    roleId: string,
    permissionId: string,
    hasAccess: boolean
  ): Promise<Response<null>> => {
    const { data } = await api.post(`/roles/${roleId}/permissions/toggle`, {
      permissionId,
      hasAccess,
    })
    return data
  },

  toggleCrud: async (
    roleId: string,
    permissionId: string,
    field: "canCreate" | "canRead" | "canUpdate" | "canDelete",
    value: boolean
  ): Promise<Response<null>> => {
    const { data } = await api.patch(`/roles/${roleId}/permissions/crud`, {
      permissionId,
      field,
      value: value ? 1 : 0,
    })
    return data
  },
}

export default roleService
