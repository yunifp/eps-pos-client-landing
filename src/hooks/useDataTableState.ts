import { useEffect, useState } from "react"
import { type SortingState } from "@tanstack/react-table"
import { useDebounce } from "./useDebounce"

export function useDataTableState(initialPageSize = 10) {
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [search, setSearch] = useState("")
  const [sorting, setSorting] = useState<SortingState>([])

  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    setPageIndex(0)
  }, [debouncedSearch])

  return {
    pageIndex,
    pageSize,
    search,
    debouncedSearch,
    sorting,

    currentPage: pageIndex + 1,

    onPageChange: setPageIndex,
    onPageSizeChange: (size: number) => {
      setPageSize(size)
      setPageIndex(0)
    },
    onSearchChange: (val: string) => {
      setSearch(val)
    },
    onSortingChange: setSorting,
  }
}
