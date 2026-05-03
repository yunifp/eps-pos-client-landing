import { CustInput } from "@/components/CustInput"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ClipboardCheckIcon, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { PermissionCreateSchema, type PermissionCreateDTO } from "../schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"
import { useCreatePermission } from "../hooks"

const PermissionCreate = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PermissionCreateDTO>({
    resolver: zodResolver(PermissionCreateSchema),
    defaultValues: {
      name: "",
      definition: "",
    },
  })

  const { mutate, isPending } = useCreatePermission()

  const onSubmit = (data: PermissionCreateDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <>
      <PageHeader
        title="Tambah Permission"
        description="Buat permission baru dan tentukan hak aksesnya dalam sistem SIP4D."
      />

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        {/* Form Utama */}
        <Card className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <CustInput
                    id="name"
                    label="Nama"
                    placeholder="Masukkan nama"
                    isRequired
                    {...register("name")}
                    error={!!errors.name}
                    errorMessage={errors.name?.message}
                  />
                  <CustInput
                    id="definition"
                    label="Definisi"
                    placeholder="Masukkan definisi"
                    isRequired
                    {...register("definition")}
                    error={!!errors.definition}
                    errorMessage={errors.definition?.message}
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2">
              <Link to="/permissions">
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

        {/* Catatan */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheckIcon className="h-4 w-4 text-primary" />
                Informasi Pendaftaran
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-4 text-xs text-muted-foreground">
                <li>
                  <strong>Nama:</strong> Disarankan menggunakan{" "}
                  <strong>NIP</strong> untuk memudahkan integrasi data.
                </li>
                <li>
                  Pastikan <strong>Email</strong> aktif untuk menerima
                  notifikasi pengesahan dokumen ABK.
                </li>
                <li>
                  Permission yang diberikan menentukan akses terhadap menu{" "}
                  <strong>Verifikasi</strong> dan <strong>Input Data</strong>.
                </li>
                <li>
                  Data yang sudah disimpan dapat diubah kembali melalui menu{" "}
                  <em>Manajemen Pengguna</em>.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

export default PermissionCreate
