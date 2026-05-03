import { useAuthStore } from "@/stores/authStore"
import { Navigate, Outlet } from "react-router-dom"

const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated && !localStorage.getItem("accessToken")) {
    return <Navigate to="/auth/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
