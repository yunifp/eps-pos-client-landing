import type { IMenu } from "@/app/menu/types"

export type IPermission = {
  id: string
  name: string
  definition: string | null
}

export type RolePermission = {
  permission: IPermission
  hasAccess: boolean
  canCreate: number
  canRead: number
  canUpdate: number
  canDelete: number
  menus: IMenu[]
}

export type CreatePermissionDTO = Omit<
  IPermission,
  "id" | "created_at" | "updated_at"
>
export type UpdatePermissionDTO = Partial<CreatePermissionDTO>

export type PaginatedPermissionResponse = {
  result: IPermission[]
  total: number
  current_page: number
  total_pages: number
}
