import roleService from "@/services/role"
import { useQuery } from "@tanstack/react-query"

export const useRole = () => {
  const useGetAllRole = () => {
    return useQuery({
      queryKey: ["roles"],
      queryFn: async () => {
        const res = await roleService.getAll()

        const result = res.data ?? []

        return result.map((r) => ({
          label: r.definition ?? "",
          value: String(r.id),
        }))
      },
      staleTime: 5 * 60 * 1000,
    })
  }

  return { useGetAllRole }
}
