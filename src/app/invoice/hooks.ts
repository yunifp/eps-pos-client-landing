import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query"
import invoiceService from "./services"
import { toast } from "@/components/CustomToaster"

export const invoiceKeys = {
  all: ["invoices"] as const,
  pagination: (params: InvoicePaginationParams) =>
    ["invoices", "pagination", params] as const,
  detail: (id: string) => ["invoice", id] as const,
  permissions: (id: string) => ["invoice", id, "permissions"] as const,
}

type InvoicePaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export const useGetInvoicesPagination = (params: InvoicePaginationParams) => {
  return useQuery({
    queryKey: invoiceKeys.pagination(params),
    queryFn: () => invoiceService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const usePayInvoice = () => {
  return useMutation({
    mutationFn: (id: string) => invoiceService.pay(id),
    onError: () => {
      toast.error("Gagal membuat link pembayaran")
    },
  })
}
