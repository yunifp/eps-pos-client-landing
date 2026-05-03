import type { Response } from "@/types/response"
import { api } from "@/services/api"
import type { PaginatedSubscriptionResponse } from "./types"

const subscriptionService = {
  getByPagination: async (params: {
    page: number
    limit: number
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<Response<PaginatedSubscriptionResponse>> => {
    const { data } = await api.get(`/subscriptions/pagination`, { params })
    return data
  },
}

export default subscriptionService
