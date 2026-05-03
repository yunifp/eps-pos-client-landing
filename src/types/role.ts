export type IRole = {
  id: string
  name: string
  definition?: string | null

  created_at?: string | null
  updated_at?: string | null
  created_by?: number | null
  updated_by?: number | null
}

export type PaginatedRoleResponse = {
  result: IRole[]
  total: number
  current_page: number
  total_pages: number
}
