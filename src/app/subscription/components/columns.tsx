import type { ColumnDef } from "@tanstack/react-table"
import type { ISubscription } from "../types"
import { Badge } from "@/components/ui/badge"
import { formatTime } from "@/utils/date"
import { Button } from "@/components/ui/button"

export const createColumns = (
  onDetail: (subscription: ISubscription) => void
): ColumnDef<ISubscription>[] => [
  {
    accessorKey: "tenant.name",
    header: "Tenant",
    cell: ({ row }) => row.original.tenant?.name || "-",
  },
  {
    accessorKey: "plan.name",
    header: "Plan",
    cell: ({ row }) => row.original.plan?.name || "-",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status
      let variant: "default" | "secondary" | "destructive" | "outline" =
        "outline"

      switch (status) {
        case "PAID":
          variant = "default"
          break
        case "PENDING":
          variant = "secondary"
          break
        case "EXPIRED":
        case "CANCELLED":
          variant = "destructive"
          break
      }

      return <Badge variant={variant}>{status}</Badge>
    },
  },
  {
    accessorKey: "startDate",
    header: "Tanggal Mulai",
    cell: ({ row }) =>
      row.original.startDate
        ? formatTime(row.original.startDate as string)
        : "-",
  },
  {
    accessorKey: "endDate",
    header: "Tanggal Berakhir",
    cell: ({ row }) =>
      row.original.endDate ? formatTime(row.original.endDate as string) : "-",
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      const subscription = row.original
      return (
        <Button
          className="cursor-pointer"
          variant="outline"
          size="sm"
          onClick={() => onDetail(subscription)}
        >
          Detail
        </Button>
      )
    },
  },
]
