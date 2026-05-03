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
import { UserEditSchema, type UserEditDTO } from "../schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { CustMultiple } from "@/components/CustMultiple"
import { useRole } from "@/hooks/useRole"
import { Link, useParams } from "react-router-dom"
import { useEffect } from "react"
import { useGetUserById, useUpdateUser } from "../hooks"

const UserEdit = () => {
  const { id } = useParams()
  const userId = id ?? ""

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<UserEditDTO>({
    resolver: zodResolver(UserEditSchema),
    defaultValues: {
      username: "",
      password: "",
      confirm_password: "",
      roles: [],
    },
  })

  const { data: response } = useGetUserById(userId)

  useEffect(() => {
    if (!response?.data) return

    const data = response.data

    console.log(data)

    reset({
      username: data.username ?? "",
      email: data.email ?? "",
      password: "",
      confirm_password: "",
      roles: data.roles?.map(String) ?? [],
    })
  }, [response, reset])

  const { useGetAllRole } = useRole()
  const { data: roleOptions } = useGetAllRole()

  const { mutate, isPending } = useUpdateUser(userId)

  const onSubmit = (data: UserEditDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <>
      <PageHeader
        title="Tambah Pengguna Baru"
        description="Buat akun pengguna baru dan tentukan peran serta hak aksesnya di sistem SIP4D."
      />

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        {/* Form Utama */}
        <Card className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
                  Informasi Akun
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <CustInput
                    id="username"
                    label="Username"
                    placeholder="Masukkan username"
                    isRequired
                    {...register("username")}
                    error={!!errors.username}
                    errorMessage={errors.username?.message}
                  />
                  <CustInput
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="cth: anjab-abk@gmail.com"
                    isRequired
                    {...register("email")}
                    error={!!errors.email}
                    errorMessage={errors.email?.message}
                  />
                  <CustInput
                    id="password"
                    label="Password"
                    type="password"
                    {...register("password")}
                    error={!!errors.password}
                    errorMessage={errors.password?.message}
                  />
                  <CustInput
                    id="confirm_password"
                    label="Konfirmasi Password"
                    type="password"
                    {...register("confirm_password")}
                    error={!!errors.confirm_password}
                    errorMessage={errors.confirm_password?.message}
                  />
                  <CustMultiple
                    control={control}
                    name="roles"
                    label="Pilih Role Akses"
                    options={roleOptions ?? []}
                    placeholder="Cari dan pilih role..."
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2">
              <Link to="/users">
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
                  <strong>Username:</strong> Disarankan menggunakan{" "}
                  <strong>NIP</strong> untuk memudahkan integrasi data.
                </li>
                <li>
                  Pastikan <strong>Email</strong> aktif untuk menerima
                  notifikasi pengesahan dokumen ABK.
                </li>
                <li>
                  Role yang diberikan menentukan akses terhadap menu{" "}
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

export default UserEdit
