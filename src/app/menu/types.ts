export type IMenu = {
  id: string
  name: string
  url: string
  icon: string
  sequence: number
  parentId: number
  module: string
  type: string
  permId: number
  children: IMenu[]
}

export type PaginatedMenuResponse = {
  result: IMenu[]
  total: number
  current_page: number
  total_pages: number
}
