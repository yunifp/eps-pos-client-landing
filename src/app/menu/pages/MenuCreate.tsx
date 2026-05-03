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
import { MenuCreateSchema, type MenuCreateDTO } from "../schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"
import { useCreateMenu, useGetMenus } from "../hooks"
import { useGetPermissions } from "@/app/permissions/hooks"
import { CustSearchableSelect } from "@/components/CustSearchableSelect"
import { CustSearchableIcon } from "@/components/CustSearchableIcon"

const MenuCreate = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<MenuCreateDTO>({
    resolver: zodResolver(MenuCreateSchema),
    defaultValues: {
      name: "",
      url: "",
      icon: "",
      sequence: 0,
      parentId: null,
      module: "",
      type: "MENU",
      permId: "",
    },
  })

  const { mutate, isPending } = useCreateMenu()

  const onSubmit = (data: MenuCreateDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  // Ambil data permission
  const { data: permissions, isLoading: permissionsLoading } =
    useGetPermissions()
  const permissionOptions = permissions?.data?.map((permission) => ({
    label: permission.name,
    value: permission.id,
  }))

  // Ambil data menu untuk parent
  const { data: parents, isLoading: parentsLoading } = useGetMenus()
  const parentOptions = parents?.data?.map((menu) => ({
    label: menu.name,
    value: menu.id,
  }))

  return (
    <>
      <PageHeader
        title="Tambah Menu"
        description="Buat menu baru dan tentukan hak aksesnya dalam sistem SIP4D."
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
                    label="Nama Menu"
                    placeholder="Masukkan nama menu"
                    isRequired
                    {...register("name")}
                    error={!!errors.name}
                    errorMessage={errors.name?.message}
                  />

                  <CustInput
                    id="url"
                    label="URL"
                    placeholder="/users, /settings, dll"
                    isRequired
                    {...register("url")}
                    error={!!errors.url}
                    errorMessage={errors.url?.message}
                  />

                  <CustSearchableIcon
                    name="icon"
                    control={control}
                    label="Icon Menu"
                    isRequired
                    error={errors.icon}
                  />

                  <CustInput
                    id="module"
                    label="Module"
                    placeholder="AUTH / USER / SYSTEM"
                    isRequired
                    {...register("module")}
                    error={!!errors.module}
                    errorMessage={errors.module?.message}
                  />

                  <CustInput
                    id="sequence"
                    label="Urutan"
                    type="number"
                    isRequired
                    {...register("sequence", { valueAsNumber: true })}
                    error={!!errors.sequence}
                    errorMessage={errors.sequence?.message}
                  />

                  <CustSearchableSelect
                    control={control}
                    name="parentId"
                    label="Parent"
                    options={parentOptions ?? []}
                    error={errors.parentId}
                    placeholder={
                      parentsLoading ? "Memuat Parent..." : "Pilih Parent"
                    }
                  />

                  <CustSearchableSelect
                    control={control}
                    name="permId"
                    label="Permission"
                    options={permissionOptions ?? []}
                    error={errors.permId}
                    placeholder={
                      permissionsLoading
                        ? "Memuat Permission..."
                        : "Pilih Permission"
                    }
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2">
              <Link to="/menus">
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
                  Menu yang diberikan menentukan akses terhadap menu{" "}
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

export default MenuCreate
