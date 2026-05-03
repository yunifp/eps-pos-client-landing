import type { IMenuAuth, IUserAuth } from "@/app/auth/types"
import { api } from "@/services/api"
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface AuthState {
  user: IUserAuth | null
  menus: IMenuAuth[] | null
  isAuthenticated: boolean
  setAuth: (user: IUserAuth) => void
  getMe: () => Promise<void>
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      user: null,
      menus: null,
      isAuthenticated: false,

      setAuth: (user) => {
        const anyUser = user as any
        const rawMenus = anyUser.menus || anyUser.menu || []

        const buildTree = (
          items: IMenuAuth[],
          parentId: string | null = null
        ): IMenuAuth[] => {
          return items
            .filter((item) => item.parentId === parentId)
            .map((item) => {
              const children = buildTree(items, item.id)
              return {
                ...item,
                ...(children.length > 0 ? { children } : {}),
              }
            })
            .sort((a, b) => a.sequence - b.sequence)
        }

        const formattedMenus = buildTree(rawMenus)
        const { menus, menu, ...userData } = anyUser

        set({
          user: userData,
          menus: formattedMenus,
          isAuthenticated: true,
        })
      },

      getMe: async () => {
        try {
          const res = await api.get("/auth/me")
          get().setAuth(res.data.data)
        } catch (error) {
          get().clearAuth()
          throw error
        }
      },

      clearAuth: () => {
        set({
          user: null,
          menus: null,
          isAuthenticated: false,
        })
      },
    }),
    {
      name: "sip4d-auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // Hanya simpan data minimal untuk UI
        user: {
          username: state.user?.username,
        },
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
