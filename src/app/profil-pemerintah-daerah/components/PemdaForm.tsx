import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Building2,
  MapPin,
  Landmark,
  TreePine,
  Users,
  ScrollText,
  ChevronLeft,
  Save,
  Info,
} from "lucide-react"

// ── section wrapper ────────────────────────────────────────────────────────────
interface SectionProps {
  icon: React.ReactNode
  title: string
  badge?: string
  color: string // tailwind bg color for icon badge
  children: React.ReactNode
}

function Section({ icon, title, badge, color, children }: SectionProps) {
  return (
    <div className="group relative">
      {/* left accent line */}
      <div
        className={`absolute top-0 left-0 h-full w-0.5 rounded-full ${color.replace("bg-", "bg-")} opacity-40`}
      />
      <div className="pl-4">
        {/* section header */}
        <div className="mb-4 flex items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${color} text-white shadow-sm`}
          >
            {icon}
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-wide text-foreground">
              {title}
            </h3>
            {badge && (
              <Badge variant="secondary" className="text-[10px] font-normal">
                {badge}
              </Badge>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

// ── label helper ──────────────────────────────────────────────────────────────
function FieldGroup({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] font-medium tracking-widest text-muted-foreground/70 uppercase">
        {label}
      </p>
      <div className="rounded-lg border border-dashed border-border/60 bg-muted/20 p-3">
        {children}
      </div>
    </div>
  )
}

// ── main form ─────────────────────────────────────────────────────────────────
export default function PemdaForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
  isPending,
  CustInput,
  CustTextArea,
}: any) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      {/* page header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Pengaturan</span>
          <span>/</span>
          <span className="font-medium text-foreground">Data Pemda</span>
        </div>
        <div className="mt-2 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Profil Pemerintah Daerah
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Kelola informasi dasar, wilayah, dan visi misi pemda
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
            <Info className="h-3 w-3" />
            Data referensi sistem
          </div>
        </div>
      </div>

      <Card className="overflow-hidden border-border/60 shadow-sm">
        {/* card top gradient strip */}
        <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-8 p-6">
            {/* ── INFORMASI DASAR ── */}
            <Section
              icon={<Building2 className="h-4 w-4" />}
              title="Informasi Dasar"
              color="bg-blue-500"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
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

                <FieldGroup label="Periode Visi Misi">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <CustInput
                        id="tahun_visi_misi_mulai"
                        label="Tahun Mulai"
                        type="number"
                        {...register("tahun_visi_misi_mulai", {
                          valueAsNumber: true,
                        })}
                        error={!!errors.tahun_visi_misi_mulai}
                        errorMessage={errors.tahun_visi_misi_mulai?.message}
                      />
                    </div>
                    <div className="mt-6 text-muted-foreground">→</div>
                    <div className="flex-1">
                      <CustInput
                        id="tahun_visi_misi_selesai"
                        label="Tahun Selesai"
                        type="number"
                        {...register("tahun_visi_misi_selesai", {
                          valueAsNumber: true,
                        })}
                        error={!!errors.tahun_visi_misi_selesai}
                        errorMessage={errors.tahun_visi_misi_selesai?.message}
                      />
                    </div>
                  </div>
                </FieldGroup>
              </div>
            </Section>

            <Separator className="opacity-50" />

            {/* ── WILAYAH ── */}
            <Section
              icon={<MapPin className="h-4 w-4" />}
              title="Wilayah"
              color="bg-emerald-500"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <FieldGroup label="Provinsi">
                  <div className="grid grid-cols-2 gap-3">
                    <CustInput
                      id="kode_provinsi"
                      label="Kode Provinsi"
                      type="number"
                      {...register("kode_provinsi", { valueAsNumber: true })}
                    />
                    <CustInput
                      id="provinsi_id"
                      label="Provinsi ID"
                      type="number"
                      {...register("provinsi_id", { valueAsNumber: true })}
                    />
                  </div>
                </FieldGroup>

                <FieldGroup label="Kabupaten / Kota">
                  <div className="grid grid-cols-2 gap-3">
                    <CustInput
                      id="kode_kabupaten"
                      label="Kode Kabupaten"
                      type="number"
                      {...register("kode_kabupaten", { valueAsNumber: true })}
                    />
                    <CustInput
                      id="kabupaten_id"
                      label="Kabupaten ID"
                      type="number"
                      {...register("kabupaten_id", { valueAsNumber: true })}
                    />
                  </div>
                </FieldGroup>
              </div>
            </Section>

            <Separator className="opacity-50" />

            {/* ── KECAMATAN ── */}
            <Section
              icon={<Landmark className="h-4 w-4" />}
              title="Statistik Kecamatan"
              badge="3 field"
              color="bg-amber-500"
            >
              <div className="grid gap-3 md:grid-cols-3">
                <CustInput
                  id="jml_kecamatan"
                  label="Total Kecamatan"
                  type="number"
                  {...register("jml_kecamatan", { valueAsNumber: true })}
                />
                <CustInput
                  id="jml_kecamatan_bulan"
                  label="Kecamatan (Bulan)"
                  type="number"
                  {...register("jml_kecamatan_bulan", { valueAsNumber: true })}
                />
                <CustInput
                  id="jml_kecamatan_tahun"
                  label="Kecamatan (Tahun)"
                  type="number"
                  {...register("jml_kecamatan_tahun", { valueAsNumber: true })}
                />
              </div>
            </Section>

            <Separator className="opacity-50" />

            {/* ── DESA ── */}
            <Section
              icon={<TreePine className="h-4 w-4" />}
              title="Statistik Desa / Kelurahan"
              badge="3 field"
              color="bg-teal-500"
            >
              <div className="grid gap-3 md:grid-cols-3">
                <CustInput
                  id="jml_kelurahan_desa"
                  label="Total Desa"
                  type="number"
                  {...register("jml_kelurahan_desa", { valueAsNumber: true })}
                />
                <CustInput
                  id="jml_kelurahan_desa_bulan"
                  label="Desa (Bulan)"
                  type="number"
                  {...register("jml_kelurahan_desa_bulan", {
                    valueAsNumber: true,
                  })}
                />
                <CustInput
                  id="jml_kelurahan_desa_tahun"
                  label="Desa (Tahun)"
                  type="number"
                  {...register("jml_kelurahan_desa_tahun", {
                    valueAsNumber: true,
                  })}
                />
              </div>
            </Section>

            <Separator className="opacity-50" />

            {/* ── PENDUDUK ── */}
            <Section
              icon={<Users className="h-4 w-4" />}
              title="Statistik Penduduk"
              color="bg-violet-500"
            >
              <div className="space-y-4">
                <FieldGroup label="Laki-laki">
                  <div className="grid grid-cols-3 gap-3">
                    <CustInput
                      id="jml_penduduk_laki"
                      label="Total"
                      type="number"
                      {...register("jml_penduduk_laki", {
                        valueAsNumber: true,
                      })}
                    />
                    <CustInput
                      id="jml_penduduk_laki_bulan"
                      label="Bulan"
                      type="number"
                      {...register("jml_penduduk_laki_bulan", {
                        valueAsNumber: true,
                      })}
                    />
                    <CustInput
                      id="jml_penduduk_laki_tahun"
                      label="Tahun"
                      type="number"
                      {...register("jml_penduduk_laki_tahun", {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                </FieldGroup>

                <FieldGroup label="Perempuan">
                  <div className="grid grid-cols-3 gap-3">
                    <CustInput
                      id="jml_penduduk_perempuan"
                      label="Total"
                      type="number"
                      {...register("jml_penduduk_perempuan", {
                        valueAsNumber: true,
                      })}
                    />
                    <CustInput
                      id="jml_penduduk_perempuan_bulan"
                      label="Bulan"
                      type="number"
                      {...register("jml_penduduk_perempuan_bulan", {
                        valueAsNumber: true,
                      })}
                    />
                    <CustInput
                      id="jml_penduduk_perempuan_tahun"
                      label="Tahun"
                      type="number"
                      {...register("jml_penduduk_perempuan_tahun", {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                </FieldGroup>
              </div>
            </Section>

            <Separator className="opacity-50" />

            {/* ── VISI & MISI ── */}
            <Section
              icon={<ScrollText className="h-4 w-4" />}
              title="Visi & Misi"
              color="bg-rose-500"
            >
              <div className="space-y-4">
                <CustTextArea
                  id="visi"
                  label="Visi"
                  placeholder="Masukkan visi"
                  {...register("visi")}
                />
                <CustTextArea
                  id="misi"
                  label="Misi"
                  placeholder="Masukkan misi"
                  {...register("misi")}
                />
              </div>
            </Section>
          </CardContent>

          {/* ── FOOTER ── */}
          <CardFooter className="flex items-center justify-between border-t bg-muted/30 px-6 py-4">
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive">*</span> Wajib diisi
            </p>
            <div className="flex gap-2">
              <Link to="/roles">
                <Button
                  variant="outline"
                  type="button"
                  size="sm"
                  className="gap-1.5"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Kembali
                </Button>
              </Link>
              <Button
                type="submit"
                disabled={isPending}
                size="sm"
                className="gap-1.5"
              >
                {isPending ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5" />
                    Simpan
                  </>
                )}
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
