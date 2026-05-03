import type { Response } from "@/types/response"
import { api } from "@/services/api"
import type { IPlan } from "./types"
import type { PlanCreateDTO, PlanEditDTO } from "./schemas"

const planService = {
  getAll: async (): Promise<Response<IPlan[]>> => {
    const { data } = await api.get(`/plans`)
    return data
  },

  getById: async (id: string): Promise<Response<IPlan>> => {
    const { data } = await api.get(`/plans/${id}`)
    return data
  },

  create: async (payload: PlanCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/plans`, payload)
    return data
  },

  edit: async (id: string, payload: PlanEditDTO): Promise<Response<null>> => {
    const { data } = await api.put(`/plans/${id}`, payload)
    return data
  },

  delete: async (id: string): Promise<Response<null>> => {
    const { data } = await api.delete(`/plans/${id}`)
    return data
  },
}

export default planService
