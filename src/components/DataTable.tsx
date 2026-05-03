import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import type {
  ColumnDef,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu"
import { TablePagination } from "./TablePagination"
import { useState } from "react"
import { Search, X } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card"
import { ShowEntries } from "./ShowEntries"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  total?: number
  pageCount: number
  pageIndex: number
  onPageChange: (pageIndex: number) => void
  leftHeaderContent?: React.ReactNode
  rightHeaderContent?: React.ReactNode
  isLoading?: boolean
  searchValue?: string
  onSearchChange?: (value: string) => void
  hideSearch?: boolean
  sorting: SortingState
  onSortingChange: (sorting: SortingState) => void
  pageSize: number
  onPageSizeChange: (size: number) => void
}

export function DataTable<TData, TValue>({
  columns,
  data,
  total,
  pageCount,
  pageIndex,
  onPageChange,
  leftHeaderContent,
  rightHeaderContent,
  isLoading,
  searchValue,
  onSearchChange,
  hideSearch = false,
  sorting,
  onSortingChange,
  pageSize,
  onPageSizeChange,
}: DataTableProps<TData, TValue>) {
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})

  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    manualSorting: true,
    pageCount,
    state: {
      sorting,
      columnVisibility,
      pagination: {
        pageIndex,
        pageSize,
      },
    },
    onSortingChange: (updater) => {
      const nextState =
        typeof updater === "function" ? updater(sorting) : updater
      onSortingChange(nextState)
    },
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater

      // Jika pageSize berubah, biasanya kita reset pageIndex ke 0
      if (newState.pageSize !== pageSize) {
        onPageSizeChange(newState.pageSize)
        onPageChange(0)
      } else {
        onPageChange(newState.pageIndex)
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <>
      <Card className="gap-0 pt-0">
        <CardHeader className="p-0">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-4">
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuContent align="end">
                  {table
                    .getAllColumns()
                    .filter((column) => column.getCanHide())
                    .map((column) => {
                      return (
                        <DropdownMenuCheckboxItem
                          key={column.id}
                          className="capitalize"
                          checked={column.getIsVisible()}
                          onCheckedChange={(value) =>
                            column.toggleVisibility(!!value)
                          }
                        >
                          {column.id}
                        </DropdownMenuCheckboxItem>
                      )
                    })}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* LOGIKA CONDITIONAL RENDERING SEARCH */}
              {!hideSearch && (
                <div className="relative max-w-xs">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Cari..."
                    value={searchValue ?? ""}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="pr-9 pl-9"
                  />
                  {searchValue && (
                    <button
                      onClick={() => onSearchChange?.("")}
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}

              {leftHeaderContent}
            </div>
            <div className="flex items-center gap-2">{rightHeaderContent}</div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="border border-primary-foreground/20 bg-primary text-center text-white"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-16 text-center"
                  >
                    <span>Memuat Data...</span>
                  </TableCell>
                </TableRow>
              ) : table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="border-x border-gray-100"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="border-t">
          <div className="flex w-full items-center justify-between">
            <div>
              <ShowEntries pageSize={pageSize} setPageSize={onPageSizeChange} />
              <p className="mt-3 text-xs text-muted-foreground">
                Menampilkan{" "}
                <span className="font-medium">{pageIndex * pageSize + 1}</span>{" "}
                -{" "}
                <span className="font-medium">
                  {Math.min((pageIndex + 1) * pageSize, total ?? 0)}
                </span>{" "}
                dari{" "}
                <span className="font-medium">
                  {total?.toLocaleString("id-ID")}
                </span>{" "}
              </p>
            </div>
            <TablePagination table={table} />
          </div>
        </CardFooter>
      </Card>
    </>
  )
}
