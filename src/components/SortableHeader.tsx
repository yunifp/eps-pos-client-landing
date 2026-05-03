import type { Column } from "@tanstack/react-table"
import { Button } from "./ui/button"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"

export function SortableHeader({
  column,
  label,
}: {
  column: Column<any>
  label: string
}) {
  const sorted = column.getIsSorted()
  return (
    <Button
      variant="ghost"
      className="text-white hover:bg-white/10"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {label}
      {sorted === "asc" ? (
        <ArrowUp className="ml-2 h-4 w-4" />
      ) : sorted === "desc" ? (
        <ArrowDown className="ml-2 h-4 w-4" />
      ) : (
        <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />
      )}
    </Button>
  )
}
