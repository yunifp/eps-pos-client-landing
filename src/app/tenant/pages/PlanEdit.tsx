import { CustInput } from "@/components/CustInput"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useParams } from "react-router-dom"
import { useEffect } from "react"
import { PlanEditSchema, type PlanEditDTO } from "../schemas"
import { useGetPlanById, useUpdatePlan } from "../hooks"

const PlanEdit = () => {
  const { id } = useParams()
  const planId = id ?? ""

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PlanEditDTO>({
    resolver: zodResolver(PlanEditSchema),
    defaultValues: {
      name: "",
      commitmentFee: 0,
      serviceFeePerTrx: 0,
      maxBranches: 1,
      dailyTrxLimit: 1,
    },
  })

  const { data: response } = useGetPlanById(planId)

  useEffect(() => {
    if (!response?.data) return

    const data = response.data

    reset({
      name: data.name ?? "",
      commitmentFee: Number(data.commitmentFee) ?? 0,
      serviceFeePerTrx: Number(data.serviceFeePerTrx) ?? 0,
      maxBranches: data.maxBranches ?? 1,
      dailyTrxLimit: data.dailyTrxLimit ?? 1,
    })
  }, [response, reset])

  const { mutate, isPending } = useUpdatePlan(planId)

  const onSubmit = (data: PlanEditDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <>
      <PageHeader
        title="Ubah Plan"
        description="Lakukan pembaruan data plan untuk memastikan informasi tetap akurat dan terbaru"
      />

      <div className="mx-auto mt-6 max-w-4xl">
        <Card className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <CustInput
                    id="name"
                    label="Nama Plan"
                    placeholder="Masukkan nama plan"
                    isRequired
                    {...register("name")}
                    error={!!errors.name}
                    errorMessage={errors.name?.message}
                  />

                  <CustInput
                    id="commitmentFee"
                    label="Commitment Fee"
                    placeholder="0"
                    type="number"
                    isRequired
                    {...register("commitmentFee", { valueAsNumber: true })}
                    error={!!errors.commitmentFee}
                    errorMessage={errors.commitmentFee?.message}
                  />

                  <CustInput
                    id="serviceFeePerTrx"
                    label="Service Fee / Transaksi"
                    placeholder="0"
                    type="number"
                    isRequired
                    {...register("serviceFeePerTrx", { valueAsNumber: true })}
                    error={!!errors.serviceFeePerTrx}
                    errorMessage={errors.serviceFeePerTrx?.message}
                  />

                  <CustInput
                    id="maxBranches"
                    label="Maks. Cabang"
                    placeholder="1"
                    type="number"
                    isRequired
                    {...register("maxBranches", { valueAsNumber: true })}
                    error={!!errors.maxBranches}
                    errorMessage={errors.maxBranches?.message}
                  />

                  <CustInput
                    id="dailyTrxLimit"
                    label="Limit Transaksi Harian"
                    placeholder="100"
                    type="number"
                    isRequired
                    {...register("dailyTrxLimit", { valueAsNumber: true })}
                    error={!!errors.dailyTrxLimit}
                    errorMessage={errors.dailyTrxLimit?.message}
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2">
              <Link to="/plans">
                <Button variant="outline" type="button">
                  Kembali
                </Button>
              </Link>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Simpan"
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </>
  )
}

export default PlanEdit
