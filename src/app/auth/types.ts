export interface UserPayload {
  id: string
  username: string
  roles: string[]
}

export interface IUserAuth {
  id: string
  username: string
  email: string
  roles: string[]
  menus?: IMenuAuth[]
}

export interface IMenuAuth {
  id: string
  name: string
  url: string
  icon: string
  parentId: string
  sequence: number
  children?: IMenuAuth[]
}

export interface RefreshTokenStore {
  [userId: string]: string
}
