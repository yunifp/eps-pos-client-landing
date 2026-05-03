import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { IUser } from "../types"
import { useMemo, useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeleteUser, useGetUsersPagination } from "../hooks"

const UserList = () => {
  const tableState = useDataTableState()

  const navigate = useNavigate()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetUsersPagination(params)

  const users = response?.data?.result || []

  const [selectedUser, setSelectedUser] = useState<IUser | null>(null)

  const deleteMutation = useDeleteUser()

  const columns = useMemo(
    () => createColumns((user) => setSelectedUser(user)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Pengguna"
        description="Kelola seluruh akun pengguna yang terdaftar di sistem SIP4D"
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={users}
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
              onClick={() => navigate("/users/create")}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tambah
            </Button>
          }
        />
      </div>

      <DeleteConfirmModal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        onConfirm={() => {
          if (selectedUser) {
            deleteMutation.mutate(selectedUser.id, {
              onSuccess: () => setSelectedUser(null),
            })
          }
        }}
      />
    </>
  )
}
export default UserList
