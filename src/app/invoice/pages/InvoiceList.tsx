import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import type { IInvoice } from "../types"
import { useCallback, useMemo, useState } from "react"
import { useGetInvoicesPagination, usePayInvoice } from "../hooks"
import { toast } from "@/components/CustomToaster"

const InvoiceList = () => {
  const tableState = useDataTableState()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const {
    data: response,
    isLoading,
    refetch,
  } = useGetInvoicesPagination(params)

  const invoices = response?.data?.result || []

  const [_, setSelectedInvoice] = useState<IInvoice | null>(null)

  // Pembayaran::start
  const { mutateAsync: payInvoice } = usePayInvoice()

  const handlePay = useCallback(
    async (invoice: IInvoice) => {
      const res = await payInvoice(invoice.id)
      const snapToken = res.data?.snapToken

      if (!snapToken) {
        toast.error("Gagal mendapatkan token pembayaran")
        return
      }

      window.snap.pay(snapToken, {
        onSuccess: () => {
          toast.success("Pembayaran berhasil")
          refetch()
        },
        onPending: () => {
          toast.info("Menunggu pembayaran")
          refetch()
        },
        onError: () => {
          toast.error("Pembayaran gagal")
        },
        onClose: () => {
          toast.info("Pembayaran dibatalkan")
        },
      })
    },
    [payInvoice, refetch]
  )

  const columns = useMemo(
    () => createColumns((invoice) => setSelectedInvoice(invoice), handlePay),
    [handlePay]
  )
  // Pembayaran::end

  return (
    <>
      <PageHeader
        title="Daftar Invoice"
        description="Kelola seluruh tagihan pembayaran tenant"
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={invoices}
          total={invoices.length}
          pageCount={1}
          pageIndex={tableState.pageIndex}
          onPageChange={tableState.onPageChange}
          pageSize={tableState.pageSize}
          onPageSizeChange={tableState.onPageSizeChange}
          searchValue={tableState.search}
          onSearchChange={tableState.onSearchChange}
          sorting={tableState.sorting}
          onSortingChange={tableState.onSortingChange}
          isLoading={isLoading}
        />
      </div>
    </>
  )
}

export default InvoiceList
