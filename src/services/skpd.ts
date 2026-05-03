import { api } from "./api"

const skpdService = {
  getByIdProvinsiKabkot: async (idProvinsi: number, idKabkot: number) => {
    const { data } = await api.get(
      `/skpd/provinsi/${idProvinsi}/kabkot/${idKabkot}`
    )
    return data
  },
}

export default skpdService
