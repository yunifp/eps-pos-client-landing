import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import permissionService from "@/services/permission"
import type { PermissionCreateDTO, PermissionEditDTO } from "./schemas"

export const permissionKeys = {
  all: ["permissions"] as const,
  pagination: (params: PermissionPaginationParams) =>
    ["permissions", "pagination", params] as const,
  detail: (id: string) => ["permission", id] as const,
  permissions: (id: string) => ["permission", id, "permissions"] as const,
}

type PermissionPaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetPermissions = () => {
  return useQuery({
    queryKey: permissionKeys.all,
    queryFn: () => permissionService.getAll(),
  })
}

export const useGetPermissionsPagination = (
  params: PermissionPaginationParams
) => {
  return useQuery({
    queryKey: permissionKeys.pagination(params),
    queryFn: () => permissionService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetPermissionById = (id: string) => {
  return useQuery({
    queryKey: permissionKeys.detail(id),
    queryFn: () => permissionService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreatePermission = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: PermissionCreateDTO) =>
      permissionService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: permissionKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat pengguna")
    },
  })
}

export const useUpdatePermission = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: PermissionEditDTO) =>
      permissionService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: permissionKeys.all })
      queryClient.invalidateQueries({ queryKey: permissionKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate pengguna")
    },
  })
}

export const useDeletePermission = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => permissionService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: permissionKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus pengguna")
    },
  })
}
