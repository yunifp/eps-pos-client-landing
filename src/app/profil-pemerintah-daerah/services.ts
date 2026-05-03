import type { Response } from "@/types/response"
import { api } from "@/services/api"
import type { IProfilPemda, PaginatedProfilPemdaResponse } from "./types"
import type { ProfilPemdaCreateDTO, ProfilPemdaEditDTO } from "./schemas"

const profilPemdaService = {
  getAll: async (): Promise<Response<IProfilPemda[]>> => {
    const { data } = await api.get(`/profil-pemerintah-daerah`)
    return data
  },

  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedProfilPemdaResponse>> => {
    const { data } = await api.get(`/profil-pemerintah-daerah/pagination`, {
      params,
    })
    return data
  },

  getById: async (id: number): Promise<Response<IProfilPemda>> => {
    const { data } = await api.get(`/profil-pemerintah-daerah/${id}/detail`)
    return data
  },

  create: async (payload: ProfilPemdaCreateDTO): Promise<Response<null>> => {
    const { data } = await api.post(`/profil-pemerintah-daerah`, payload)
    return data
  },

  edit: async (
    id: number,
    payload: ProfilPemdaEditDTO
  ): Promise<Response<null>> => {
    const { data } = await api.put(`/profil-pemerintah-daerah/${id}`, payload)
    return data
  },

  delete: async (id: number): Promise<Response<null>> => {
    const { data } = await api.delete(`/profil-pemerintah-daerah/${id}`)
    return data
  },
}

export default profilPemdaService
