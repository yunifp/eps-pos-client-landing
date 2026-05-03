import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMemo, useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeleteRole, useGetRolesPagination } from "../hooks"
import type { IRole } from "@/types/role"

const RoleList = () => {
  const tableState = useDataTableState()

  const navigate = useNavigate()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetRolesPagination(params)

  const roles = response?.data?.result || []

  const [selectedRole, setSelectedRole] = useState<IRole | null>(null)

  const deleteMutation = useDeleteRole()

  const columns = useMemo(
    () => createColumns((role) => setSelectedRole(role)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Role & Izin Akses"
        description="Kelola peran pengguna dan atur izin akses untuk memastikan keamanan serta kontrol sistem berjalan optimal"
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={roles}
          total={response?.data?.total ?? 0}
          pageCount={response?.data?.total_pages ?? 1}
          pageIndex={tableState.pageIndex}
          onPageChange={tableState.onPageChange}
          pageSize={tableState.pageSize}
          onPageSizeChange={tableState.onPageSizeChange}
          searchValue={tableState.search}
          onSearchChange={tableState.onSearchChange}
          sorting={tableState.sorting}
          onSortingChange={tableState.onSortingChange}
          isLoading={isLoading}
          rightHeaderContent={
            <Button
              className="cursor-pointer"
              onClick={() => navigate("/roles/create")}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tambah
            </Button>
          }
        />
      </div>

      <DeleteConfirmModal
        open={!!selectedRole}
        onClose={() => setSelectedRole(null)}
        onConfirm={() => {
          if (selectedRole) {
            deleteMutation.mutate(selectedRole.id, {
              onSuccess: () => setSelectedRole(null),
            })
          }
        }}
      />
    </>
  )
}
export default RoleList
