import type { Response } from "@/types/response"
import type { IKabkot, IProvinsi } from "@/types/wilayah"
import { api } from "./api"

const wilayahService = {
  getAllProvinsi: async (): Promise<Response<IProvinsi[]>> => {
    const { data } = await api.get(`/wilayah/provinsi/all`)
    return data
  },

  getKabkotByIdProvinsi: async (id: number): Promise<Response<IKabkot[]>> => {
    const { data } = await api.get(`/wilayah/kabkot/provinsi/${id}`)
    return data
  },
}

export default wilayahService
