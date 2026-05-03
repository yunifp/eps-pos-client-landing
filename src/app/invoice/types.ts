import type { ISubscription } from "../subscription/types"

export type InvoiceStatus = "PENDING" | "PAID" | "FAILED" | "EXPIRED"

export interface IInvoice {
  id: string
  subscriptionId: string
  subscription?: ISubscription

  invoiceNumber: string

  amount: number | string
  status: InvoiceStatus
  paymentMethod?: string | null
  externalId?: string | null
  paidAt?: string | Date | null

  createdAt?: string | Date
}

export type PaginatedInvoiceResponse = {
  result: IInvoice[]
  total: number
  current_page: number
  total_pages: number
}
