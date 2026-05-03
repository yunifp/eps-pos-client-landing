import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./components/layout/MainLayout"
import ProtectedRoute from "./components/layout/ProtectedRoute"
import Dashboard from "./app/dashboard/pages/Dashboard"
import UserCreate from "./app/user/pages/UserCreate"
import UserList from "./app/user/pages/UserList"
import BaseLayout from "./components/layout/BaseLayout"
import Login from "./app/auth/pages/Login"
import NotFound from "./app/error/pages/NotFound"
import { CustomToaster } from "./components/CustomToaster"
import UserEdit from "./app/user/pages/UserEdit"
import RoleList from "./app/role/pages/RoleList"
import RoleCreate from "./app/role/pages/RoleCreate"
import RoleEdit from "./app/role/pages/RoleEdit"
import RolePermissions from "./app/role/pages/RolePermissions"
import PermissionList from "./app/permissions/pages/PermissionList"
import PermissionCreate from "./app/permissions/pages/PermissionCreate"
import PermissionEdit from "./app/permissions/pages/PermissionEdit"
import MenuList from "./app/menu/pages/MenuList"
import MenuCreate from "./app/menu/pages/MenuCreate"
import MenuEdit from "./app/menu/pages/MenuEdit"
import RoleBasedGuard from "./components/layout/RoleBaseGuard"
import Forbidden from "./app/error/pages/Forbidden"
import PlanList from "./app/plan/pages/PlanList"
import PlanEdit from "./app/plan/pages/PlanEdit"
import PlanCreate from "./app/plan/pages/PlanCreate"
import TenantList from "./app/tenant/pages/TenantList"
import TenantCreate from "./app/tenant/pages/TenantCreate"
import SubscriptionList from "./app/subscription/pages/SubscriptionList"
import InvoiceList from "./app/invoice/pages/InvoiceList"
import Home from "./app/home/pages/Home"

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route path="/auth/login" element={<Login />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route element={<RoleBasedGuard />}>
                <Route path="/home" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/users" element={<UserList />} />
                <Route path="/users/:id/edit" element={<UserEdit />} />
                <Route path="/users/create" element={<UserCreate />} />

                <Route path="/roles" element={<RoleList />} />
                <Route path="/roles/create" element={<RoleCreate />} />
                <Route path="/roles/:id/edit" element={<RoleEdit />} />
                <Route
                  path="/roles/:id/permissions"
                  element={<RolePermissions />}
                />

                <Route path="/permissions" element={<PermissionList />} />
                <Route
                  path="/permissions/create"
                  element={<PermissionCreate />}
                />
                <Route
                  path="/permissions/:id/edit"
                  element={<PermissionEdit />}
                />

                <Route path="/menus" element={<MenuList />} />
                <Route path="/menus/create" element={<MenuCreate />} />
                <Route path="/menus/:id/edit" element={<MenuEdit />} />

                <Route path="/plans" element={<PlanList />} />
                <Route path="/plans/create" element={<PlanCreate />} />
                <Route path="/plans/:id/edit" element={<PlanEdit />} />

                <Route path="/tenants" element={<TenantList />} />
                <Route path="/tenants/create" element={<TenantCreate />} />

                <Route path="/subscriptions" element={<SubscriptionList />} />

                <Route path="/invoices" element={<InvoiceList />} />
              </Route>
            </Route>
          </Route>

          <Route path="/forbidden" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <CustomToaster />
    </QueryClientProvider>
  )
}

export default App
