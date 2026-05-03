import PageHeader from "@/components/PageHeader"
import {
  useGetRolePermissions,
  useToggleCrud,
  useTogglePermission,
} from "../hooks"
import { useParams } from "react-router-dom"
import PermissionCard from "../components/PermissionCard"

const RolePermissions = () => {
  const { id } = useParams()
  const roleId = Number(id)

  const { mutate: togglePerm, isPending: isPermissionPending } =
    useTogglePermission(roleId)
  const { mutate: toggleCrud, isPending: isCrudPending } = useToggleCrud(roleId)
  const { data: response, isLoading } = useGetRolePermissions(roleId)

  const handleToggle = (permissionId: number, isChecked: boolean) => {
    togglePerm({
      permissionId,
      hasAccess: isChecked,
    })
  }

  const handleToggleCrud = (
    permissionId: number,
    field: "canCreate" | "canRead" | "canUpdate" | "canDelete",
    value: boolean
  ) => {
    toggleCrud({ permissionId, field, value })
  }

  const permissions = response?.data ?? []

  if (isLoading)
    return <div className="p-8 text-center">Memuat data akses...</div>

  return (
    <>
      <PageHeader
        title="Hak Akses"
        description="Kelola izin akses untuk role ini"
      />
      <div className="mt-6 space-y-3">
        {permissions.map((item) => (
          <PermissionCard
            key={item.permission.id}
            item={item}
            onToggle={handleToggle}
            onToggleCrud={handleToggleCrud}
            disabled={isPermissionPending || isCrudPending}
          />
        ))}
      </div>
    </>
  )
}
export default RolePermissions
