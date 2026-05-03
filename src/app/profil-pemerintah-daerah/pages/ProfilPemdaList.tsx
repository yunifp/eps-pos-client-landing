import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useMemo, useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeleteProfilPemda, useGetProfilPemdasPagination } from "../hooks"
import type { IProfilPemda } from "../types"

const ProfilPemdaList = () => {
  const tableState = useDataTableState()

  const navigate = useNavigate()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetProfilPemdasPagination(params)

  const profilPemdas = response?.data?.result || []

  const [selectedProfilPemda, setSelectedProfilPemda] =
    useState<IProfilPemda | null>(null)

  const deleteMutation = useDeleteProfilPemda()

  const columns = useMemo(
    () => createColumns((profilPemda) => setSelectedProfilPemda(profilPemda)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Profil Pemerintah Daerah"
        description="Kelola data profil pemerintah daerah mencakup informasi wilayah, kependudukan, serta visi dan misi daerah"
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={profilPemdas}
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
              onClick={() => navigate("/profil-pemerintah-daerah/create")}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tambah
            </Button>
          }
        />
      </div>

      <DeleteConfirmModal
        open={!!selectedProfilPemda}
        onClose={() => setSelectedProfilPemda(null)}
        onConfirm={() => {
          if (selectedProfilPemda) {
            deleteMutation.mutate(selectedProfilPemda.id, {
              onSuccess: () => setSelectedProfilPemda(null),
            })
          }
        }}
      />
    </>
  )
}
export default ProfilPemdaList
