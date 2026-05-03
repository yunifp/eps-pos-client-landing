import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import userService from "./services"
import type { UserCreateDTO, UserEditDTO } from "./schemas"
import { toast } from "@/components/CustomToaster"

// Centralized query keys
export const userKeys = {
  all: ["users"] as const,
  pagination: (params: UserPaginationParams) =>
    ["users", "pagination", params] as const,
  detail: (id: string) => ["user", id] as const,
}

type UserPaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetUsers = () => {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: () => userService.getAll(),
  })
}

export const useGetUsersPagination = (params: UserPaginationParams) => {
  return useQuery({
    queryKey: userKeys.pagination(params),
    queryFn: () => userService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetUserById = (id: string) => {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: UserCreateDTO) => userService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat pengguna")
    },
  })
}

export const useUpdateUser = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: UserEditDTO) => userService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate pengguna")
    },
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => userService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus pengguna")
    },
  })
}
