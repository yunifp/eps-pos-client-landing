import type { Response } from "@/types/response"
import { api } from "@/services/api"
import type { PaginatedInvoiceResponse } from "./types"

const invoiceService = {
  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedInvoiceResponse>> => {
    const { data } = await api.get(`/invoices/pagination`, { params })
    return data
  },

  pay: async (id: string): Promise<Response<{ snapToken: string }>> => {
    const { data } = await api.post(`/midtrans/pay/${id}`)
    return data
  },
}

export default invoiceService
