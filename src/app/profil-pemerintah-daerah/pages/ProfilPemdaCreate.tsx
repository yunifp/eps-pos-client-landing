import { CustInput } from "@/components/CustInput"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useForm } from "react-hook-form"
import { ProfilPemdaCreateSchema, type ProfilPemdaCreateDTO } from "../schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"
import { useCreateProfilPemda } from "../hooks"
import { CustTextArea } from "@/components/CustTextArea"
import { FormSection } from "../components/FormSection"
import { Building2, MapPin, ScrollText } from "lucide-react"

const ProfilPemdaCreate = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfilPemdaCreateDTO>({
    resolver: zodResolver(ProfilPemdaCreateSchema),
    defaultValues: {
      nama_pemda: "",

      kode_provinsi: null,
      provinsi_id: null,
      kode_kabupaten: null,
      kabupaten_id: null,

      jml_kecamatan: null,
      jml_kecamatan_bulan: null,
      jml_kecamatan_tahun: null,

      jml_kelurahan_desa: null,
      jml_kelurahan_desa_bulan: null,
      jml_kelurahan_desa_tahun: null,

      jml_penduduk_laki: null,
      jml_penduduk_laki_bulan: null,
      jml_penduduk_laki_tahun: null,

      jml_penduduk_perempuan: null,
      jml_penduduk_perempuan_bulan: null,
      jml_penduduk_perempuan_tahun: null,

      tahun_visi_misi_mulai: null,
      tahun_visi_misi_selesai: null,

      visi: "",
      misi: "",
    },
  })

  const { mutate, isPending } = useCreateProfilPemda()

  const onSubmit = (data: ProfilPemdaCreateDTO) => {
    mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <>
      <PageHeader
        title="Tambah Profil Pemerintah Daerah"
        description="Buat role baru dan tentukan hak aksesnya dalam sistem SIP4D."
      />

      <div className="mt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* ── Informasi Dasar ── */}
          <FormSection
            icon={<Building2 className="h-4 w-4" />}
            title="Informasi Dasar"
            iconColor="bg-blue-500"
          >
            <CustInput
              id="nama_pemda"
              label="Nama Pemda"
              placeholder="Masukkan nama pemda"
              isRequired
              {...register("nama_pemda")}
              error={!!errors.nama_pemda}
              errorMessage={errors.nama_pemda?.message}
            />
          </FormSection>

          {/* Wilayah dan Penduduk */}
          <FormSection
            icon={<MapPin className="h-4 w-4" />}
            title="Wilayah dan Penduduk"
            iconColor="bg-emerald-500"
          >
            <div className="space-y-4">
              <div className="flex w-full flex-row gap-2">
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
              </div>
              <div className="flex w-full flex-row gap-2">
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
              </div>
              <div className="flex w-full flex-row gap-2">
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
              </div>
              <div className="flex w-full flex-row gap-2">
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
                <CustInput
                  id="nama_pemda"
                  label="Nama Pemda"
                  placeholder="Masukkan nama pemda"
                  isRequired
                  {...register("nama_pemda")}
                  error={!!errors.nama_pemda}
                  errorMessage={errors.nama_pemda?.message}
                />
              </div>
            </div>
          </FormSection>

          {/* Visi dan Misi */}
          <FormSection
            icon={<ScrollText className="h-4 w-4" />}
            title="Visi dan Misi"
            iconColor="bg-purple-500"
          >
            <div className="space-y-4">
              <CustTextArea
                id="visi"
                label="Visi"
                placeholder="Masukkan visi"
                isRequired
                {...register("visi")}
                error={!!errors.visi}
                errorMessage={errors.visi?.message}
              />
              <CustTextArea
                id="misi"
                label="Misi"
                placeholder="Masukkan misi"
                isRequired
                {...register("misi")}
                error={!!errors.misi}
                errorMessage={errors.misi?.message}
              />
            </div>
          </FormSection>

          <Card>
            <CardFooter className="flex justify-end gap-2">
              <Link to="/roles">
                <Button variant="outline" type="button">
                  Kembali
                </Button>
              </Link>

              <Button type="submit" disabled={isPending}>
                {isPending ? "Menyimpan..." : "Simpan"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </>
  )
}

export default ProfilPemdaCreate
