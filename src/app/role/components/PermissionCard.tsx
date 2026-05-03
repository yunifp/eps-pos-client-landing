import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import type { IMenu } from "@/app/menu/types"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import type { RolePermission } from "@/types/permission"
import { Eye, Pencil, Plus, Shield, Trash2 } from "lucide-react"

interface PermissionCardProps {
  item: RolePermission
  onToggle: (permissionId: string, isChecked: boolean) => void
  onToggleCrud: (
    permissionId: string,
    field: "canCreate" | "canRead" | "canUpdate" | "canDelete",
    value: boolean
  ) => void
  disabled?: boolean
}

const PermissionCard = ({
  item,
  onToggle,
  onToggleCrud,
  disabled,
}: PermissionCardProps) => {
  const totalMenus = item.menus.reduce(
    (acc, m) => acc + 1 + (m.children?.length ?? 0),
    0
  )

  const crudFields: {
    key: "canCreate" | "canRead" | "canUpdate" | "canDelete"
    label: string
    icon: React.ReactNode
    activeBg: string
    activeText: string
    activeBorder: string
    activeBadge: string
  }[] = [
    {
      key: "canCreate",
      label: "Create",
      icon: <Plus className="h-4 w-4" />,
      activeBg: "bg-emerald-500/10",
      activeText: "text-emerald-600",
      activeBorder: "border-emerald-500/40",
      activeBadge: "bg-emerald-500/20 text-emerald-600",
    },
    {
      key: "canRead",
      label: "Read",
      icon: <Eye className="h-4 w-4" />,
      activeBg: "bg-blue-500/10",
      activeText: "text-blue-600",
      activeBorder: "border-blue-500/40",
      activeBadge: "bg-blue-500/20 text-blue-600",
    },
    {
      key: "canUpdate",
      label: "Update",
      icon: <Pencil className="h-4 w-4" />,
      activeBg: "bg-amber-500/10",
      activeText: "text-amber-600",
      activeBorder: "border-amber-500/40",
      activeBadge: "bg-amber-500/20 text-amber-600",
    },
    {
      key: "canDelete",
      label: "Delete",
      icon: <Trash2 className="h-4 w-4" />,
      activeBg: "bg-red-500/10",
      activeText: "text-red-600",
      activeBorder: "border-red-500/40",
      activeBadge: "bg-red-500/20 text-red-600",
    },
  ]

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem
        value={item.permission.id.toString()}
        className={cn(
          "mb-3 rounded-xl border-2 px-4 transition-all duration-200",
          item.hasAccess
            ? "border-primary/50 bg-primary/2"
            : "border-dashed border-muted-foreground/20 bg-muted/30 opacity-70",
          disabled && "pointer-events-none" // Mencegah klik saat loading
        )}
      >
        <div className="flex items-center gap-3">
          <Checkbox
            className={disabled ? "cursor-not-allowed" : "cursor-pointer"}
            id={`perm-${item.permission.id}`}
            checked={item.hasAccess}
            disabled={disabled} // Disable checkbox saat proses API
            onCheckedChange={(checked) => {
              onToggle(item.permission.id, checked === true)
            }}
          />

          <AccordionTrigger className="flex-1 py-4 hover:no-underline">
            <div className="flex items-center gap-3 text-left">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold",
                  item.hasAccess
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {item.permission.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="space-y-0.5">
                <p className="text-sm leading-none font-semibold">
                  {item.permission.name}
                </p>
                {item.permission.definition && (
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {item.permission.definition}
                  </p>
                )}
              </div>
            </div>

            <div className="mr-2 ml-auto flex items-center gap-2">
              <Badge variant="secondary" className="font-normal">
                {totalMenus} menu
              </Badge>
            </div>
          </AccordionTrigger>
        </div>

        <AccordionContent className="border-t pt-2 pb-4">
          {/* CRUD Toggles - hanya tampil kalau hasAccess */}
          {item.hasAccess && (
            <div className="mb-4 rounded-xl border border-border bg-white p-3">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Shield className="h-3 w-3" />
                Hak Akses CRUD
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {crudFields.map(
                  ({
                    key,
                    label,
                    icon,
                    activeBg,
                    activeText,
                    activeBorder,
                    activeBadge,
                  }) => {
                    const isActive = item[key] === 1
                    return (
                      <button
                        key={key}
                        disabled={disabled}
                        onClick={() =>
                          onToggleCrud(item.permission.id, key, !isActive)
                        }
                        className={cn(
                          "group flex items-center justify-between rounded-lg border-2 px-3 py-2.5 transition-all duration-200",
                          isActive
                            ? cn(activeBg, activeBorder)
                            : "border-dashed border-muted-foreground/20 bg-background hover:border-muted-foreground/40 hover:bg-muted/50",
                          disabled && "cursor-not-allowed opacity-50"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "transition-colors duration-200",
                              isActive ? activeText : "text-muted-foreground"
                            )}
                          >
                            {icon}
                          </span>
                          <span
                            className={cn(
                              "text-xs font-semibold transition-colors duration-200",
                              isActive ? activeText : "text-muted-foreground"
                            )}
                          >
                            {label}
                          </span>
                        </div>
                        <Badge
                          className={cn(
                            "pointer-events-none border-0 px-1.5 py-0 text-[10px] font-bold",
                            isActive
                              ? activeBadge
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          {isActive ? "ON" : "OFF"}
                        </Badge>
                      </button>
                    )
                  }
                )}
              </div>
            </div>
          )}

          <div className="space-y-1">
            {item.menus.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground italic">
                Tidak ada menu untuk permission ini
              </p>
            ) : (
              item.menus.map((menu) => <MenuTree key={menu.id} menu={menu} />)
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export default PermissionCard

const MenuTree = ({ menu }: { menu: IMenu }) => (
  <div className="group">
    <div className="flex items-center gap-2 rounded-md px-3 py-2 transition-colors hover:bg-accent">
      <span className="h-2 w-2 shrink-0 rounded-full bg-muted-foreground/30" />
      <span className="flex-1 text-sm font-medium">{menu.name}</span>
      <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
        {menu.url}
      </span>
    </div>

    {menu.children?.length > 0 && (
      <div className="my-1 ml-4 space-y-1 border-l border-border pl-4">
        {menu.children.map((child) => (
          <div
            key={child.id}
            className="flex items-center gap-2 rounded-md px-3 py-1.5 transition-colors hover:bg-accent/50"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/20" />
            <span className="flex-1 text-xs text-foreground/80">
              {child.name}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground/70">
              {child.url}
            </span>
          </div>
        ))}
      </div>
    )}
  </div>
)
