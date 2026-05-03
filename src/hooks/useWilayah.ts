import wilayahService from "@/services/wilayah"
import { useQuery } from "@tanstack/react-query"

export const useWilayah = () => {
  const useProvinsi = () => {
    return useQuery({
      queryKey: ["wilayah", "provinsi"],
      queryFn: async () => {
        const res = await wilayahService.getAllProvinsi()

        const result = res.data ?? []

        return result.map((p) => ({
          label: p.nama_provinsi,
          value: p.id,
        }))
      },
      staleTime: Infinity,
    })
  }

  const useKabkot = (provinsiId?: number) => {
    return useQuery({
      queryKey: ["wilayah", "kabkot", provinsiId],
      queryFn: async () => {
        if (!provinsiId) return []
        const res = await wilayahService.getKabkotByIdProvinsi(provinsiId)

        const result = res.data ?? []
        return result.map((k) => ({
          label: k.nama_kota,
          value: k.id,
        }))
      },
      enabled: !!provinsiId,
      staleTime: Infinity,
    })
  }

  return { useProvinsi, useKabkot }
}
