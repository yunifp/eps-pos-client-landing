import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import type { IPlan } from "@/app/plan/types"

interface PlanSelectorProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  plans: IPlan[]
  label?: string
  error?: FieldError
  isRequired?: boolean
  isLoading?: boolean
}

const formatRupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n)

function PlanSelector<T extends FieldValues>({
  name,
  control,
  plans,
  label,
  error,
  isRequired,
  isLoading,
}: PlanSelectorProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className="flex flex-col gap-2">
          {label && (
            <label>
              {label}
              {isRequired && <span className="ml-1 text-destructive">*</span>}
            </label>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-40 animate-pulse rounded-xl border bg-muted"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {plans.map((plan) => {
                const isSelected = field.value === plan.id
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => field.onChange(plan.id)}
                    className={cn(
                      "relative flex flex-col gap-3 rounded-xl border p-4 text-left transition-all hover:border-primary/50",
                      isSelected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border bg-background"
                    )}
                  >
                    {/* Checkmark */}
                    {isSelected && (
                      <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                        <Check className="h-3 w-3 text-primary-foreground" />
                      </div>
                    )}

                    {/* Plan name */}
                    <p className="text-sm font-medium">{plan.name}</p>

                    {/* Commitment fee */}
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Commitment fee
                      </p>
                      <p className="text-base font-semibold">
                        {formatRupiah(Number(plan.commitmentFee))}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        + {formatRupiah(Number(plan.serviceFeePerTrx))} / trx
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col gap-1 border-t pt-3">
                      <p className="text-xs text-muted-foreground">
                        {plan.maxBranches} cabang &middot;{" "}
                        {plan.dailyTrxLimit.toLocaleString("id-ID")} trx/hari
                      </p>
                      {plan.multiBranch && (
                        <span className="w-fit rounded-md border border-green-200 bg-green-50 px-1.5 py-0.5 text-[11px] font-medium text-green-700">
                          Multi-cabang
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {error && <p className="text-xs text-destructive">{error.message}</p>}
        </div>
      )}
    />
  )
}

export default PlanSelector
