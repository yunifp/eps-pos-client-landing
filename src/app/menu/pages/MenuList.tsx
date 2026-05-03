import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMemo, useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeleteMenu, useGetMenusPagination } from "../hooks"
import type { IMenu } from "../types"

const MenuList = () => {
  const tableState = useDataTableState()

  const navigate = useNavigate()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetMenusPagination(params)

  const menus = response?.data?.result || []

  const [selectedMenu, setSelectedMenu] = useState<IMenu | null>(null)

  const deleteMutation = useDeleteMenu()

  const columns = useMemo(
    () => createColumns((menu) => setSelectedMenu(menu)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Menu"
        description="Kelola dan konfigurasi hak akses pengguna berdasarkan peran untuk menjaga keamanan dan integritas sistem."
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={menus}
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
              onClick={() => navigate("/menus/create")}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tambah
            </Button>
          }
        />
      </div>

      <DeleteConfirmModal
        open={!!selectedMenu}
        onClose={() => setSelectedMenu(null)}
        onConfirm={() => {
          if (selectedMenu) {
            deleteMutation.mutate(selectedMenu.id, {
              onSuccess: () => setSelectedMenu(null),
            })
          }
        }}
      />
    </>
  )
}
export default MenuList
