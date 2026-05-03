import { Navigate, useLocation, Outlet } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"

const checkPathAccess = (menus: any[] | null, currentPath: string): boolean => {
  if (!menus) return false

  return menus.some((menu) => {
    if (currentPath.startsWith(menu.url)) return true

    if (menu.children) {
      return checkPathAccess(menu.children, currentPath)
    }

    return false
  })
}

const RoleBasedGuard = () => {
  const { menus, isAuthenticated } = useAuthStore()
  const location = useLocation()
  const currentPath = location.pathname

  if (!isAuthenticated) {
    return <Navigate to="/forbidden" state={{ from: location }} replace />
  }

  const isPublicProtected = ["/profile"].includes(currentPath)

  const hasAccess = isPublicProtected || checkPathAccess(menus, currentPath)

  if (!hasAccess) {
    return <Navigate to="/forbidden" replace />
  }

  return <Outlet />
}

export default RoleBasedGuard
