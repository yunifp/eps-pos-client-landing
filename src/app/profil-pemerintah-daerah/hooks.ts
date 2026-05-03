import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { toast } from "@/components/CustomToaster"
import profilPemdaService from "./services"
import type { ProfilPemdaCreateDTO, ProfilPemdaEditDTO } from "./schemas"

// Centralized query keys
export const profilPemdaKeys = {
  all: ["profil-pemda"] as const,
  pagination: (params: ProfilPemdaPaginationParams) =>
    ["profil-pemda", "pagination", params] as const,
  detail: (id: number) => ["profil-pemda", id] as const,
  permissions: (id: number) => ["profil-pemda", id, "permissions"] as const,
}

type ProfilPemdaPaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetProfilPemdas = () => {
  return useQuery({
    queryKey: profilPemdaKeys.all,
    queryFn: () => profilPemdaService.getAll(),
  })
}

export const useGetProfilPemdasPagination = (
  params: ProfilPemdaPaginationParams
) => {
  return useQuery({
    queryKey: profilPemdaKeys.pagination(params),
    queryFn: () => profilPemdaService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useGetProfilPemdaById = (id: number) => {
  return useQuery({
    queryKey: profilPemdaKeys.detail(id),
    queryFn: () => profilPemdaService.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useCreateProfilPemda = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ProfilPemdaCreateDTO) =>
      profilPemdaService.create(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: profilPemdaKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal membuat pengguna")
    },
  })
}

export const useUpdateProfilPemda = (id: number) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ProfilPemdaEditDTO) =>
      profilPemdaService.edit(id, payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: profilPemdaKeys.all })
      queryClient.invalidateQueries({ queryKey: profilPemdaKeys.detail(id) })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal mengupdate pengguna")
    },
  })
}

export const useDeleteProfilPemda = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => profilPemdaService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: profilPemdaKeys.all })
      toast.success(response.message)
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? "Gagal menghapus pengguna")
    },
  })
}
