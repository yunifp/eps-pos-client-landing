import { Card, CardContent } from "@/components/ui/card"
import type { ITenant } from "../types"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getLogoUrl } from "@/utils/file"

function TenantCard({
  tenant,
  onEdit,
  onDelete,
  onDetail,
}: {
  tenant: ITenant
  onEdit: (tenant: ITenant) => void
  onDelete: (tenant: ITenant) => void
  onDetail: (tenant: ITenant) => void
}) {
  const initials = tenant.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()

  const statusMap: Record<
    ITenant["status"],
    { label: string; className: string }
  > = {
    ACTIVE: {
      label: "Aktif",
      className: "bg-green-50 text-green-700 border-green-200",
    },
    PENDING: {
      label: "Pending",
      className: "bg-yellow-50 text-yellow-700 border-yellow-200",
    },
    SUSPENDED: {
      label: "Suspended",
      className: "bg-red-50 text-red-700 border-red-200",
    },
    DELETED: {
      label: "Dihapus",
      className: "bg-gray-50 text-gray-500 border-gray-200",
    },
  }

  const subscriptionStatusMap: Record<
    string,
    { label: string; className: string }
  > = {
    ACTIVE: { label: "Aktif", className: "text-green-600" },
    TRIALING: { label: "Trial", className: "text-blue-600" },
    PAST_DUE: { label: "Jatuh Tempo", className: "text-orange-600" },
    CANCELED: { label: "Dibatalkan", className: "text-red-500" },
    EXPIRED: { label: "Kadaluarsa", className: "text-gray-400" },
  }

  const status = statusMap[tenant.status]
  const color = tenant.primaryColor || "#0F9485"

  const sub = tenant.subscriptions?.[0] ?? null
  const subStatus = sub?.status ? subscriptionStatusMap[sub.status] : null
  const subExpiry = sub?.endDate
    ? new Date(sub.endDate).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null

  return (
    <Card className="overflow-hidden p-0">
      <div className="h-1.5" style={{ background: color }} />
      <CardContent className="flex flex-col gap-3 p-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md text-sm font-medium"
            style={
              !tenant.logoUrl ? { background: `${color}18`, color } : undefined
            }
          >
            {tenant.logoUrl ? (
              <img
                src={getLogoUrl(tenant.logoUrl)}
                alt={tenant.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                  e.currentTarget.parentElement!.textContent = initials
                }}
              />
            ) : (
              initials
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{tenant.name}</p>
            <p className="font-mono text-xs text-muted-foreground">
              /{tenant.slug}
            </p>
          </div>
          <Badge variant="outline" className={status.className}>
            {status.label}
          </Badge>
        </div>

        <Separator />

        {/* Plan & Tanggal Dibuat */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Plan:{" "}
            <span className="font-medium text-foreground">
              {tenant.plan?.name ?? "-"}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">
            {new Date(tenant.createdAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Subscription */}
        {sub ? (
          <div className="flex items-center justify-between gap-2 rounded-md border bg-muted/40 px-3 py-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>Langganan:</span>
              {subStatus && (
                <span className={`font-medium ${subStatus.className}`}>
                  {subStatus.label}
                </span>
              )}
            </div>
            {subExpiry && (
              <p className="text-xs text-muted-foreground">
                s/d{" "}
                <span className="font-medium text-foreground">{subExpiry}</span>
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-md border border-dashed px-3 py-2 text-center text-xs text-muted-foreground">
            Belum ada langganan
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={() => onDetail(tenant)}
          >
            Detail
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={() => onEdit(tenant)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            className="flex-1"
            onClick={() => onDelete(tenant)}
          >
            Hapus
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default TenantCard
