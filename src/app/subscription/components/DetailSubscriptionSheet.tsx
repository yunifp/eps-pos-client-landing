import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { ISubscription } from "../types"
import DetailRow from "@/components/DetailRow"
import {
  Building2,
  Calendar,
  CalendarClock,
  Hash,
  Layers,
  Mail,
} from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Activity } from "react"
import { Badge } from "@/components/ui/badge"

export function DetailSubscriptionSheet({
  subscription,
  open,
  onClose,
}: {
  subscription: ISubscription | null
  open: boolean
  onClose: () => void
}) {
  if (!subscription) return null

  const subscriptionStatusMap: Record<
    string,
    { label: string; className: string }
  > = {
    PAID: { label: "Aktif", className: "text-green-600" },
    PENDING: { label: "Menunggu Pembayaran", className: "text-yellow-600" },
    EXPIRED: { label: "Kadaluarsa", className: "text-gray-400" },
    CANCELLED: { label: "Dibatalkan", className: "text-red-500" },
  }

  const invoiceStatusMap: Record<string, { label: string; className: string }> =
    {
      PAID: {
        label: "Lunas",
        className: "bg-green-50 text-green-700 border-green-200",
      },
      PENDING: {
        label: "Menunggu",
        className: "bg-yellow-50 text-yellow-700 border-yellow-200",
      },
      FAILED: {
        label: "Gagal",
        className: "bg-red-50 text-red-700 border-red-200",
      },
      EXPIRED: {
        label: "Kadaluarsa",
        className: "bg-gray-50 text-gray-500 border-gray-200",
      },
    }

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return "-"
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const subStatus = subscriptionStatusMap[subscription.status]

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="px-6 pt-5 pb-4">
          <SheetTitle className="text-base">Detail Langganan</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 pb-8">
          <div className="flex flex-col gap-6">
            {/* Info Tenant */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Tenant
              </p>
              <div className="grid grid-cols-2 gap-4">
                <DetailRow
                  icon={Building2}
                  label="Nama"
                  value={subscription.tenant?.name}
                />
                <DetailRow
                  icon={Hash}
                  label="Slug"
                  value={
                    subscription.tenant?.slug
                      ? `/${subscription.tenant.slug}`
                      : undefined
                  }
                />
                <DetailRow
                  icon={Mail}
                  label="Email"
                  value={subscription.tenant?.email}
                />
              </div>
            </section>

            <Separator />

            {/* Info Langganan */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Langganan
              </p>
              <div className="grid grid-cols-2 gap-4">
                <DetailRow
                  icon={Layers}
                  label="Plan"
                  value={subscription.plan?.name}
                />
                <DetailRow
                  icon={Activity}
                  label="Status"
                  valueNode={
                    <span
                      className={`text-sm font-medium ${subStatus?.className}`}
                    >
                      {subStatus?.label ?? subscription.status}
                    </span>
                  }
                />
                <DetailRow
                  icon={CalendarClock}
                  label="Mulai"
                  value={formatDate(subscription.startDate)}
                />
                <DetailRow
                  icon={CalendarClock}
                  label="Berakhir"
                  value={formatDate(subscription.endDate)}
                />
                <DetailRow
                  icon={Calendar}
                  label="Dibuat"
                  value={formatDate(subscription.createdAt)}
                />
              </div>
            </section>

            <Separator />

            {/* Info Invoice */}
            <section className="flex flex-col gap-4">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Riwayat Invoice
              </p>
              {subscription.invoices && subscription.invoices.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {subscription.invoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="flex items-center justify-between rounded-md border px-3 py-2.5"
                    >
                      <div className="flex flex-col gap-0.5">
                        <p className="font-mono text-xs font-medium">
                          {invoice.invoiceNumber}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(invoice.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <p className="text-xs font-medium">
                          {new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                          }).format(parseFloat(invoice.amount as string))}
                        </p>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${invoiceStatusMap[invoice.status]?.className}`}
                        >
                          {invoiceStatusMap[invoice.status]?.label ??
                            invoice.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Belum ada invoice.
                </p>
              )}
            </section>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
