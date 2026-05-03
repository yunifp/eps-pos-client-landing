import type { ColumnDef } from "@tanstack/react-table"
import { SortableHeader } from "@/components/SortableHeader"
import ActionCell from "./ActionCell"
import type { IMenu } from "../types"
import DynamicIcon from "@/components/DynamicIcon"

export const createColumns = (
  onDeleteClick: (menu: IMenu) => void
): ColumnDef<IMenu>[] => [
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
    accessorKey: "icon",
    header: "Icon",
    cell: ({ row }) => {
      const icon = row.original.icon
      return <DynamicIcon name={icon} className="mx-auto h-5 w-5" />
    },
  },

  {
    accessorKey: "name",
    header: ({ column }) => (
      <SortableHeader column={column} label="Nama Menu" />
    ),
    enableSorting: true,
  },

  {
    accessorKey: "url",
    header: ({ column }) => <SortableHeader column={column} label="URL" />,
    enableSorting: true,
  },

  {
    accessorKey: "module",
    header: ({ column }) => <SortableHeader column={column} label="Module" />,
    enableSorting: true,
  },

  {
    accessorKey: "type",
    header: ({ column }) => <SortableHeader column={column} label="Type" />,
    cell: ({ row }) => {
      const type = row.original.type

      return (
        <div className="text-center">
          <span className="rounded bg-gray-200 px-2 py-1 text-xs">{type}</span>
        </div>
      )
    },
  },

  {
    accessorKey: "sequence",
    header: ({ column }) => <SortableHeader column={column} label="Urutan" />,
    enableSorting: true,
    cell: ({ row }) => {
      const menu = row.original

      return (
        <div className="text-center">
          {menu.sequence.toLocaleString("id-ID")}
        </div>
      )
    },
  },

  {
    id: "actions",
    header: () => <div className="text-center">Aksi</div>,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <ActionCell menu={row.original} onDeleteClick={onDeleteClick} />
      </div>
    ),
  },
]
