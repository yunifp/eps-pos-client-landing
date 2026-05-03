import type { ColumnDef } from "@tanstack/react-table"
import type { IUser } from "../types"
import { formatTime } from "@/utils/date"
import { SortableHeader } from "@/components/SortableHeader"
import ActionCell from "./ActionCell"

export const createColumns = (
  onDeleteClick: (user: IUser) => void
): ColumnDef<IUser>[] => [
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
    accessorKey: "username",
    header: ({ column }) => <SortableHeader column={column} label="Username" />,
    enableSorting: true,
  },
  {
    accessorKey: "email",
    header: ({ column }) => <SortableHeader column={column} label="Email" />,
    enableSorting: true,
  },
  {
    accessorKey: "last_login",
    header: ({ column }) => (
      <SortableHeader column={column} label="Login Terakhir" />
    ),
    enableSorting: true,
    cell: ({ row }) => {
      const lastLogin = row.original.last_login
      return lastLogin ? formatTime(lastLogin) : "-"
    },
  },
  {
    accessorKey: "last_activity",
    header: "Aktivitas Terakhir",
    cell: ({ row }) => {
      const lastActivity = row.original.last_activity
      return lastActivity ? formatTime(lastActivity) : "-"
    },
  },
  {
    id: "actions",
    header: () => <div className="text-center">Aksi</div>,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <ActionCell user={row.original} onDeleteClick={onDeleteClick} />
      </div>
    ),
  },
]
