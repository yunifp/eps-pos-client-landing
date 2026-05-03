import type { ColumnDef } from "@tanstack/react-table"
import { SortableHeader } from "@/components/SortableHeader"
import ActionCell from "./ActionCell"
import type { IPermission } from "@/types/permission"

export const createColumns = (
  onDeleteClick: (permission: IPermission) => void
): ColumnDef<IPermission>[] => [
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
        <ActionCell permission={row.original} onDeleteClick={onDeleteClick} />
      </div>
    ),
  },
]
