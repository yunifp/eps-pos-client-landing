import type { ColumnDef } from "@tanstack/react-table"
import { SortableHeader } from "@/components/SortableHeader"
import ActionCell from "./ActionCell"
import type { IRole } from "@/types/role"

export const createColumns = (
  onDeleteClick: (role: IRole) => void
): ColumnDef<IRole>[] => [
  {
    id: "no",
    header: "No",
    cell: ({ row, table }) => {
      const { pageIndex, pageSize } = table.getState().pagination
      return (
        <div className="text-center">
          {(pageIndex * pageSize + row.index + 1).toLocaleString("id-ID")}
        </div>
      )
    },
  },
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column} label="Nama" />,
    enableSorting: true,
  },
  {
    accessorKey: "definition",
    header: ({ column }) => (
      <SortableHeader column={column} label="Definition" />
    ),
    enableSorting: true,
  },
  {
    id: "actions",
    header: () => <div className="text-center">Aksi</div>,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <ActionCell role={row.original} onDeleteClick={onDeleteClick} />
      </div>
    ),
  },
]
