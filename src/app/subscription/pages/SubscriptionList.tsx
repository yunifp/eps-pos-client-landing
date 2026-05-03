import { DataTable } from "@/components/DataTable"
import PageHeader from "@/components/PageHeader"
import { createColumns } from "../components/columns"
import { useDataTableState } from "@/hooks/useDataTableState"
import type { ISubscription } from "../types"
import { useMemo, useState } from "react"
import { useGetSubscriptionsPagination } from "../hooks"
import { DetailSubscriptionSheet } from "../components/DetailSubscriptionSheet"

const SubscriptionList = () => {
  const tableState = useDataTableState()

  const params = {
    page: tableState.currentPage,
    limit: tableState.pageSize,
    search: tableState.debouncedSearch,
    sortBy: tableState.sorting[0]?.id,
    sortOrder: (tableState.sorting[0]?.desc ? "desc" : "asc") as "desc" | "asc",
  }

  const { data: response, isLoading } = useGetSubscriptionsPagination(params)

  const subscriptions = response?.data?.result || []

  const [selectedSubscription, setSelectedSubscription] =
    useState<ISubscription | null>(null)

  const columns = useMemo(
    () =>
      createColumns((subscription) => setSelectedSubscription(subscription)),
    []
  )

  return (
    <>
      <PageHeader
        title="Daftar Subscription"
        description="Kelola seluruh data langganan tenant"
      />

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={subscriptions}
          total={subscriptions.length}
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

      <DetailSubscriptionSheet
        subscription={selectedSubscription}
        open={!!selectedSubscription}
        onClose={() => setSelectedSubscription(null)}
      />
    </>
  )
}

export default SubscriptionList
