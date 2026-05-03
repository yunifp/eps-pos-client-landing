import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { IPlan } from "../types"
import { formatRupiah } from "@/utils/string"

export function PlanCard({
  plan,
  onEdit,
  onDelete,
}: {
  plan: IPlan
  onEdit: (plan: IPlan) => void
  onDelete: (plan: IPlan) => void
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <h3 className="text-base font-medium">{plan.name}</h3>
        <div className="flex gap-1">
          {plan.multiBranch && (
            <Badge
              variant="outline"
              className="border-green-200 bg-green-50 text-green-600"
            >
              Multi-cabang
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Harga</p>
          <p className="text-xl font-medium">
            {formatRupiah(plan.commitmentFee)}
          </p>
          <p className="text-xs text-muted-foreground">
            + {formatRupiah(plan.serviceFeePerTrx)} / transaksi
          </p>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md bg-muted p-3">
            <p className="mb-1 text-xs text-muted-foreground">Maks. cabang</p>
            <p className="font-medium">{plan.maxBranches} cabang</p>
          </div>
          <div className="rounded-md bg-muted p-3">
            <p className="mb-1 text-xs text-muted-foreground">Limit harian</p>
            <p className="font-medium">
              {plan.dailyTrxLimit.toLocaleString("id-ID")} trx
            </p>
          </div>
        </div>
        <div className="mt-auto flex gap-2">
          <Button
            size="sm"
            className="flex-1 cursor-pointer"
            onClick={() => onEdit(plan)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            className="flex-1 cursor-pointer"
            onClick={() => onDelete(plan)}
          >
            Hapus
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
