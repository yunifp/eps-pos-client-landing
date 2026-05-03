import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { type Table as TanstackTable } from "@tanstack/react-table"

type TablePaginationProps<TData> = {
  table: TanstackTable<TData>
}

export function TablePagination<TData>({ table }: TablePaginationProps<TData>) {
  const pageCount = table.getPageCount()
  const currentPage = table.getState().pagination.pageIndex

  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = []
    const maxVisible = 1

    if (pageCount <= 7) {
      return Array.from({ length: pageCount }, (_, i) => i)
    }

    pages.push(0)

    const start = Math.max(currentPage - maxVisible, 1)
    const end = Math.min(currentPage + maxVisible, pageCount - 2)

    if (start > 1) pages.push("ellipsis")
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    if (end < pageCount - 2) pages.push("ellipsis")

    pages.push(pageCount - 1)
    return pages
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex w-full items-center justify-end">
      <Pagination className="mx-0 w-auto">
        <PaginationContent className="gap-1">
          {/* List Angka Halaman */}
          <div className="mr-4 flex items-center -space-x-px">
            {pageNumbers.map((p, idx) => (
              <PaginationItem key={idx}>
                {p === "ellipsis" ? (
                  <span className="px-2 text-muted-foreground">...</span>
                ) : (
                  <PaginationLink
                    href="#"
                    isActive={currentPage === p}
                    onClick={(e) => {
                      e.preventDefault()
                      table.setPageIndex(p)
                    }}
                    className="h-9 w-9"
                  >
                    {(p + 1).toLocaleString("id-ID")}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
          </div>

          {/* Tombol Navigasi Terpisah */}
          <div className="flex items-center gap-2">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  table.previousPage()
                }}
                className={
                  table.getCanPreviousPage()
                    ? "border border-input bg-background hover:bg-accent"
                    : "pointer-events-none border border-input bg-background opacity-50"
                }
              />
            </PaginationItem>

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  table.nextPage()
                }}
                className={
                  table.getCanNextPage()
                    ? "border border-input bg-background hover:bg-accent"
                    : "pointer-events-none border border-input bg-background opacity-50"
                }
              />
            </PaginationItem>
          </div>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
