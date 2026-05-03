import { CustInput } from "@/components/CustInput"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"
import { PlanCreateSchema, type PlanCreateDTO } from "../schemas"
import { useCreatePlan } from "../hooks"

const PlanCreate = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PlanCreateDTO>({
    resolver: zodResolver(PlanCreateSchema),
    defaultValues: {
      name: "",
      commitmentFee: 0,
      serviceFeePerTrx: 0,
      maxBranches: 1,
      dailyTrxLimit: 1,
    },
  })

  const { mutate, isPending } = useCreatePlan()

  const onSubmit = (data: PlanCreateDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <>
      <PageHeader
        title="Tambah Plan"
        description="Buat paket berlangganan baru dengan mengatur biaya, limit transaksi, dan fitur yang tersedia"
      />

      <div className="mx-auto mt-6 max-w-4xl">
        {/* Form Utama */}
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

export default PlanCreate
