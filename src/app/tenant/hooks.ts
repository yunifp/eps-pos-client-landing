import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import tenantService from "./services"
import type { TenantCreateDTO, TenantEditDTO } from "./schemas"

export const tenantKeys = {
  all: ["tenants"] as const,
  detail: (id: string) => ["tenant", id] as const,
  tenants: (id: string) => ["tenant", id, "tenants"] as const,
}

export const useGetTenants = () => {
  return useQuery({
    queryKey: tenantKeys.all,
    queryFn: () => tenantService.getAll(),
  })
}

export const useGetTenantById = (id: string) => {
  return useQuery({
    queryKey: tenantKeys.detail(id),
    queryFn: () => tenantService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreateTenant = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: TenantCreateDTO) => tenantService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat tenant")
    },
  })
}

export const useUpdateTenant = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: TenantEditDTO) => tenantService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.all })
      queryClient.invalidateQueries({ queryKey: tenantKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate tenant")
    },
  })
}

export const useDeleteTenant = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => tenantService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus tenant")
    },
  })
}
