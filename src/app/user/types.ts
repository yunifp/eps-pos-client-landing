export type IUser = {
  id: string
  email: string
  username: string
  banned: boolean

  lastLogin?: Date | null
  lastActivity?: Date | null
  forgotExp?: string | null
  rememberTime?: Date | null
  rememberExp?: string | null
  verificationCode?: string | null
  totpSecret?: string | null
  ipAddress?: string | null

  createdAt?: Date | null
  updatedAt?: Date | null
  createdBy?: string | null
  updatedBy?: string | null
}

export type CreateUserDTO = Omit<IUser, "id" | "created_at" | "updated_at">
export type UpdateUserDTO = Partial<CreateUserDTO>

export type PaginatedUserResponse = {
  result: IUser[]
  total: number
  current_page: number
  total_pages: number
}

// Mengambil sekalian dengan role nya
export interface IUserDetail extends IUser {
  roles: number[]
}
