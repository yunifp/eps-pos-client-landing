import type { IPlan } from "../plan/types"
import type { ISubscription } from "../subscription/types"

export interface ITenant {
  id: string
  name: string
  slug: string
  status: "ACTIVE" | "SUSPENDED" | "DELETED" | "PENDING"

  planId: string
  plan?: IPlan

  subscriptions?: ISubscription[] | null

  description?: string | null
  email?: string | null
  phone?: string | null
  address?: string | null
  website?: string | null
  timezone?: string | null
  locale?: string | null

  primaryColor?: string | null
  logoUrl?: string | null
  faviconUrl?: string | null

  createdAt: string | Date
  updatedAt: string | Date
}
