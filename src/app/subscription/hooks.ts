import { keepPreviousData, useQuery } from "@tanstack/react-query"
import subscriptionService from "./services"

export const subscriptionKeys = {
  all: ["subscriptions"] as const,
  pagination: (params: SubscriptionPaginationParams) =>
    ["subscriptions", "pagination", params] as const,
  detail: (id: string) => ["subscription", id] as const,
  permissions: (id: string) => ["subscription", id, "permissions"] as const,
}

type SubscriptionPaginationParams = {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortOrder?: "asc" | "desc"
}
export const useGetSubscriptionsPagination = (
  params: SubscriptionPaginationParams
) => {
  return useQuery({
    queryKey: subscriptionKeys.pagination(params),
    queryFn: () => subscriptionService.getByPagination(params),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  })
}
