import type { Response } from "@/types/response"
import { api } from "@/services/api"
import type { ITenant } from "./types"
import type { TenantCreateDTO, TenantEditDTO } from "./schemas"

const tenantService = {
  getAll: async (): Promise<Response<ITenant[]>> => {
    const { data } = await api.get(`/tenants`)
    return data
  },

  getById: async (id: string): Promise<Response<ITenant>> => {
    const { data } = await api.get(`/tenants/${id}`)
    return data
  },

  create: async (payload: TenantCreateDTO): Promise<Response<null>> => {
    const formData = new FormData()

    Object.entries(payload).forEach(([key, value]) => {
      if (key === "logo") return
      if (value !== undefined && value !== null && value !== "") {
        formData.append(key, String(value))
      }
    })

    if (payload.logo?.[0]) {
      formData.append("logo", payload.logo[0])
    }

    const { data } = await api.post(`/tenants`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return data
  },

  edit: async (id: string, payload: TenantEditDTO): Promise<Response<null>> => {
    const { data } = await api.put(`/tenants/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/tenants/${id}`)
    return data
  },
}

export default tenantService
