import type { ColumnDef } from "@tanstack/react-table"
import type { IInvoice } from "../types"
import { Badge } from "@/components/ui/badge"
import { formatTime } from "@/utils/date"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { CreditCard, MoreHorizontal, Trash } from "lucide-react"

export const createColumns = (
  onDelete: (invoice: IInvoice) => void,
  onPay: (invoice: IInvoice) => void
): ColumnDef<IInvoice>[] => [
  {
    accessorKey: "invoiceNumber",
    header: "No. Invoice",
    cell: ({ row }) => row.original.invoiceNumber,
  },
  {
    accessorKey: "subscription.tenant.name",
    header: "Tenant",
    cell: ({ row }) => row.original.subscription?.tenant?.name || "-",
  },
  {
    accessorKey: "amount",
    header: "Jumlah",
    cell: ({ row }) => {
      const amount = parseFloat(row.original.amount as string)
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(amount)
    },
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
        case "FAILED":
        case "EXPIRED":
          variant = "destructive"
          break
      }

      return <Badge variant={variant}>{status}</Badge>
    },
  },
  {
    accessorKey: "paymentMethod",
    header: "Metode Bayar",
    cell: ({ row }) => row.original.paymentMethod || "-",
  },
  {
    accessorKey: "paidAt",
    header: "Tanggal Bayar",
    cell: ({ row }) =>
      row.original.paidAt ? formatTime(row.original.paidAt as string) : "-",
  },
  {
    accessorKey: "createdAt",
    header: "Dibuat",
    cell: ({ row }) =>
      row.original.createdAt
        ? formatTime(row.original.createdAt as string)
        : "-",
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      const invoice = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {(invoice.status === "PENDING" || invoice.status === "FAILED") && (
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => onPay(invoice)}
              >
                <CreditCard className="h-4 w-4" />
                Bayar
              </DropdownMenuItem>
            )}

            <DropdownMenuItem
              className="cursor-pointer text-destructive"
              onClick={() => onDelete(invoice)}
            >
              <Trash className="h-4 w-4" />
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
