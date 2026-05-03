import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Layers,
  Activity,
} from "lucide-react"
import type { ITenant } from "../types"
import { getLogoUrl } from "@/utils/file"
import DetailRow from "@/components/DetailRow"

interface DetailTenantSheetProps {
  tenant: ITenant | null
  open: boolean
  onClose: () => void
}

const statusMap = {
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

export function DetailTenantSheet({
  tenant,
  open,
  onClose,
}: DetailTenantSheetProps) {
  if (!tenant) return null

  const status =
    statusMap[tenant.status as keyof typeof statusMap] ?? statusMap.PENDING
  const color = tenant.primaryColor || "#0F9485"
  const initials = tenant.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()

  // Ambil subscription terbaru
  const sub =
    tenant.subscriptions
      ?.slice()
      .sort(
        (a, b) =>
          new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime()
      )[0] ?? null

  const subscriptionStatusMap: Record<
    string,
    { label: string; className: string }
  > = {
    PAID: { label: "Aktif", className: "text-green-600" },
    PENDING: { label: "Menunggu Pembayaran", className: "text-yellow-600" },
    EXPIRED: { label: "Kadaluarsa", className: "text-gray-400" },
    CANCELLED: { label: "Dibatalkan", className: "text-red-500" },
  }

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return "-"
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="px-6 pt-5 pb-4">
          <SheetTitle className="text-base">Detail Tenant</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 pb-8">
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl text-base font-medium"
                style={
                  !tenant.logoUrl
                    ? { background: `${color}18`, color }
                    : undefined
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
                <p className="truncate font-medium">{tenant.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  /{tenant.slug}
                </p>
              </div>
              <Badge variant="outline" className={status.className}>
                {status.label}
              </Badge>
            </div>

            {tenant.description && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {tenant.description}
              </p>
            )}

            <Separator />

            {/* Informasi Umum */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Informasi Umum
              </p>
              <div className="grid grid-cols-2 gap-4">
                <DetailRow
                  icon={Layers}
                  label="Plan"
                  value={tenant.plan?.name}
                />
                <DetailRow
                  icon={Clock}
                  label="Timezone"
                  value={tenant.timezone}
                />
                <DetailRow icon={Globe} label="Locale" value={tenant.locale} />
                <DetailRow
                  icon={Calendar}
                  label="Bergabung"
                  value={formatDate(tenant.createdAt)}
                />
              </div>
            </section>

            <Separator />

            {/* Kontak */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Kontak & Lokasi
              </p>
              <div className="grid grid-cols-2 gap-4">
                <DetailRow icon={Mail} label="Email" value={tenant.email} />
                <DetailRow icon={Phone} label="Telepon" value={tenant.phone} />
              </div>
              <DetailRow icon={Globe} label="Website" value={tenant.website} />
              <DetailRow icon={MapPin} label="Alamat" value={tenant.address} />
            </section>

            <Separator />

            {/* Subscription */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Subscription
              </p>
              {sub ? (
                <div className="grid grid-cols-2 gap-4">
                  <DetailRow
                    icon={Layers}
                    label="Plan"
                    value={sub.plan?.name ?? tenant.plan?.name}
                  />
                  <DetailRow
                    icon={Activity}
                    label="Status"
                    value={
                      subscriptionStatusMap[sub.status]?.label ?? sub.status
                    }
                  />
                  <DetailRow
                    icon={Calendar}
                    label="Mulai"
                    value={formatDate(sub.startDate)}
                  />
                  <DetailRow
                    icon={Calendar}
                    label="Berakhir"
                    value={formatDate(sub.endDate)}
                  />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Belum ada subscription.
                </p>
              )}
            </section>

            <Separator />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
