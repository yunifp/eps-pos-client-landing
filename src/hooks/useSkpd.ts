import { useQuery } from "@tanstack/react-query"
import type { ISkpd } from "@/types/skpd"
import skpdService from "@/services/skpd"

export const useSkpd = (idProvinsi?: number, idKabkot?: number) => {
  return useQuery({
    queryKey: ["skpd", idProvinsi, idKabkot],

    queryFn: async () => {
      if (!idProvinsi) return []

      const res = await skpdService.getByIdProvinsiKabkot(
        idProvinsi,
        idKabkot || 0
      )
      return res.data.map((item: ISkpd) => ({
        label: item.nmunit,
        value: item.unitkey,
      }))
    },

    enabled: !!idProvinsi,

    staleTime: 5 * 60 * 1000,
  })
}
