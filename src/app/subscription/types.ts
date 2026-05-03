import type { IInvoice } from "../invoice/types"
import type { IPlan } from "../plan/types"
import type { ITenant } from "../tenant/types"

export type SubscriptionStatus = "PENDING" | "PAID" | "EXPIRED" | "CANCELLED"

export interface ISubscription {
  id: string
  tenantId: string
  tenant?: ITenant
  planId: string
  plan?: IPlan

  status: SubscriptionStatus

  startDate?: string | Date | null
  endDate?: string | Date | null

  invoices?: IInvoice[]

  createdAt?: string | Date
  updatedAt?: string | Date
}

export type PaginatedSubscriptionResponse = {
  result: ISubscription[]
  total: number
  current_page: number
  total_pages: number
}
