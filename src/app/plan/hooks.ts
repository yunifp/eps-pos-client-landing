import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import planService from "./services"
import type { PlanCreateDTO, PlanEditDTO } from "./schemas"

export const planKeys = {
  all: ["plans"] as const,
  detail: (id: string) => ["plan", id] as const,
  plans: (id: string) => ["plan", id, "plans"] as const,
}

export const useGetPlans = () => {
  return useQuery({
    queryKey: planKeys.all,
    queryFn: () => planService.getAll(),
  })
}

export const useGetPlanById = (id: string) => {
  return useQuery({
    queryKey: planKeys.detail(id),
    queryFn: () => planService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreatePlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: PlanCreateDTO) => planService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: planKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat plan")
    },
  })
}

export const useUpdatePlan = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: PlanEditDTO) => planService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: planKeys.all })
      queryClient.invalidateQueries({ queryKey: planKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate plan")
    },
  })
}

export const useDeletePlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => planService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: planKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus plan")
    },
  })
}
