import { useForm } from "react-hook-form"
import { TenantCreateSchema, type TenantCreateDTO } from "../schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCreateTenant } from "../hooks"
import { useGetPlans } from "@/app/plan/hooks"
import PageHeader from "@/components/PageHeader"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CustInput } from "@/components/CustInput"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { CustColorSelector } from "@/components/CustColorSelector"
import PlanSelector from "../components/PlanSelector"
import { CustTextArea } from "@/components/CustTextArea"
import { CustInputFile } from "@/components/CustInputFile"

const TenantCreate = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<TenantCreateDTO>({
    resolver: zodResolver(TenantCreateSchema),
    defaultValues: {
      name: "",
      slug: "",
      planId: "",
      description: "",
      email: "",
      phone: "",
      address: "",
      website: "",
      timezone: "Asia/Jakarta",
      locale: "id-ID",
      primaryColor: "",
      logo: undefined,
    },
  })

  const { mutate, isPending } = useCreateTenant()
  const { data: plansResponse, isLoading: plansLoading } = useGetPlans()
  const plans = plansResponse?.data || []

  const onSubmit = (data: TenantCreateDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  console.log(errors)

  return (
    <>
      <PageHeader
        title="Tambah Tenant"
        description="Daftarkan tenant baru dengan mengatur informasi bisnis, kontak, dan konfigurasi tampilan"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {/* Step 1 - Informasi Utama */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  1
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">
                    Informasi Utama
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Nama, slug, dan deskripsi tenant
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <CustInput
                  id="name"
                  label="Nama Tenant"
                  placeholder="Kopi Nusantara"
                  isRequired
                  {...register("name")}
                  error={!!errors.name}
                  errorMessage={errors.name?.message}
                />
                <CustInput
                  id="slug"
                  label="Slug"
                  placeholder="kopi-nusantara"
                  isRequired
                  {...register("slug")}
                  error={!!errors.slug}
                  errorMessage={errors.slug?.message}
                />
                <div className="md:col-span-2">
                  <CustTextArea
                    id="description"
                    label="Deskripsi"
                    placeholder="Deskripsi singkat bisnis tenant"
                    {...register("description")}
                    error={!!errors.description}
                    errorMessage={errors.description?.message}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 2 - Pilih Plan */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  2
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">
                    Pilih Plan
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Tentukan paket berlangganan untuk tenant ini
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <PlanSelector
                name="planId"
                control={control}
                plans={plans}
                isRequired
                error={errors.planId}
                isLoading={plansLoading}
              />
            </CardContent>
          </Card>

          {/* Step 3 - Kontak & Lokasi */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  3
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">
                    Kontak & Lokasi
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Informasi kontak dan alamat bisnis
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <CustInput
                  id="email"
                  label="Email"
                  placeholder="hello@tenant.com"
                  {...register("email")}
                  error={!!errors.email}
                  errorMessage={errors.email?.message}
                />
                <CustInput
                  id="phone"
                  label="No. Telepon"
                  placeholder="08123456789"
                  {...register("phone")}
                  error={!!errors.phone}
                  errorMessage={errors.phone?.message}
                />
                <CustInput
                  id="website"
                  label="Website"
                  placeholder="https://tenant.com"
                  {...register("website")}
                  error={!!errors.website}
                  errorMessage={errors.website?.message}
                />
                <CustInput
                  id="address"
                  label="Alamat"
                  placeholder="Jl. Contoh No. 1, Kota"
                  {...register("address")}
                  error={!!errors.address}
                  errorMessage={errors.address?.message}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 4 - Branding */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  4
                </div>
                <div>
                  <CardTitle className="text-sm font-medium">
                    Branding & Lokalisasi
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Warna, logo, dan pengaturan regional
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <CustColorSelector
                  name="primaryColor"
                  control={control}
                  label="Warna Utama"
                  error={errors.primaryColor}
                />
                <CustInput
                  id="timezone"
                  label="Timezone"
                  placeholder="Asia/Jakarta"
                  {...register("timezone")}
                  error={!!errors.timezone}
                  errorMessage={errors.timezone?.message}
                />
                <CustInputFile
                  id="logo"
                  label="Logo Tenant"
                  accept="image/jpeg,image/png,image/webp,image/svg+xml"
                  isRequired
                  {...register("logo")}
                  error={!!errors.logo}
                  errorMessage={errors.logo?.message as string}
                  onClear={() => setValue("logo", undefined as any)}
                />
                <CustInput
                  id="locale"
                  label="Locale"
                  placeholder="id-ID"
                  {...register("locale")}
                  error={!!errors.locale}
                  errorMessage={errors.locale?.message}
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-2 pb-8">
            <Link to="/tenants">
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
          </div>
        </div>
      </form>
    </>
  )
}

export default TenantCreate
