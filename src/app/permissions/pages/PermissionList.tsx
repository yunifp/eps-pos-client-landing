import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMemo, useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeletePermission, useGetPermissionsPagination } from "../hooks"
import type { IPermission } from "@/types/permission"

const PermissionList = () => {
  const tableState = useDataTableState()

  const navigate = useNavigate()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetPermissionsPagination(params)

  const permissions = response?.data?.result || []

  const [selectedPermission, setSelectedPermission] =
    useState<IPermission | null>(null)

  const deleteMutation = useDeletePermission()

  const columns = useMemo(
    () => createColumns((permission) => setSelectedPermission(permission)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Permission"
        description="Kelola dan konfigurasi hak akses pengguna berdasarkan peran untuk menjaga keamanan dan integritas sistem."
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={permissions}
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
              onClick={() => navigate("/permissions/create")}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tambah
            </Button>
          }
        />
      </div>

      <DeleteConfirmModal
        open={!!selectedPermission}
        onClose={() => setSelectedPermission(null)}
        onConfirm={() => {
          if (selectedPermission) {
            deleteMutation.mutate(selectedPermission.id, {
              onSuccess: () => setSelectedPermission(null),
            })
          }
        }}
      />
    </>
  )
}
export default PermissionList
