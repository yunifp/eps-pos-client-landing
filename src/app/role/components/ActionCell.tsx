import { useNavigate } from "react-router-dom"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ListCheck, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import type { IRole } from "@/types/role"

const ActionCell = ({
  role,
  onDeleteClick,
}: {
  role: IRole
  onDeleteClick: (role: IRole) => void
}) => {
  const navigate = useNavigate()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => navigate(`/roles/${role.id}/permissions`)}
        >
          <ListCheck className="mr-2 h-4 w-4" />
          Hak Akses
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate(`/roles/${role.id}/edit`)}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => onDeleteClick(role)}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Hapus
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ActionCell
