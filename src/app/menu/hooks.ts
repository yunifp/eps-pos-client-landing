import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import menuService from "./services"
import type { MenuCreateDTO, MenuEditDTO } from "./schemas"

export const menuKeys = {
  all: ["menus"] as const,
  pagination: (params: MenuPaginationParams) =>
    ["menus", "pagination", params] as const,
  detail: (id: string) => ["menu", id] as const,
  menus: (id: string) => ["menu", id, "menus"] as const,
}

type MenuPaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetMenus = () => {
  return useQuery({
    queryKey: menuKeys.all,
    queryFn: () => menuService.getAll(),
  })
}

export const useGetMenusPagination = (params: MenuPaginationParams) => {
  return useQuery({
    queryKey: menuKeys.pagination(params),
    queryFn: () => menuService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetMenuById = (id: string) => {
  return useQuery({
    queryKey: menuKeys.detail(id),
    queryFn: () => menuService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreateMenu = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: MenuCreateDTO) => menuService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: menuKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat pengguna")
    },
  })
}

export const useUpdateMenu = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: MenuEditDTO) => menuService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: menuKeys.all })
      queryClient.invalidateQueries({ queryKey: menuKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate pengguna")
    },
  })
}

export const useDeleteMenu = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => menuService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: menuKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus pengguna")
    },
  })
}
