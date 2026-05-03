import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import roleService from "@/services/role"
import type { RoleCreateDTO, RoleEditDTO } from "./schemas"

// Centralized query keys
export const roleKeys = {
  all: ["roles"] as const,
  pagination: (params: RolePaginationParams) =>
    ["roles", "pagination", params] as const,
  detail: (id: string) => ["role", id] as const,
  permissions: (id: string) => ["role", id, "permissions"] as const,
}

type RolePaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetRoles = () => {
  return useQuery({
    queryKey: roleKeys.all,
    queryFn: () => roleService.getAll(),
  })
}

export const useGetRolesPagination = (params: RolePaginationParams) => {
  return useQuery({
    queryKey: roleKeys.pagination(params),
    queryFn: () => roleService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetRoleById = (id: string) => {
  return useQuery({
    queryKey: roleKeys.detail(id),
    queryFn: () => roleService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetRolePermissions = (id: string) => {
  return useQuery({
    queryKey: roleKeys.permissions(id),
    queryFn: () => roleService.getPermissions(id),
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: RoleCreateDTO) => roleService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat pengguna")
    },
  })
}

export const useUpdateRole = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: RoleEditDTO) => roleService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
      queryClient.invalidateQueries({ queryKey: roleKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate pengguna")
    },
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => roleService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus pengguna")
    },
  })
}

export const useTogglePermission = (roleId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    // Payload: ID yang diklik dan apakah dia dicentang atau tidak
    mutationFn: ({
      permissionId,
      hasAccess,
    }: {
      permissionId: string
      hasAccess: boolean
    }) => roleService.togglePermission(roleId, permissionId, hasAccess),

    onSuccess: (response) => {
      // Refresh data agar status 'hasAccess' di UI sinkron dengan DB
      queryClient.invalidateQueries({ queryKey: roleKeys.permissions(roleId) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengubah hak akses")
    },
  })
}

export const useToggleCrud = (roleId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      permissionId,
      field,
      value,
    }: {
      permissionId: string
      field: "canCreate" | "canRead" | "canUpdate" | "canDelete"
      value: boolean
    }) => roleService.toggleCrud(roleId, permissionId, field, value),

    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: roleKeys.permissions(roleId) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengubah hak akses")
    },
  })
}
