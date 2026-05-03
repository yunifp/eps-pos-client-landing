import z from "zod"

const ProfilPemdaBaseSchema = z.object({
  nama_pemda: z
    .string()
    .min(3, "Nama pemda minimal 3 karakter")
    .max(191, "Nama pemda terlalu panjang"),
  kode_provinsi: z.number().int().nullable().optional(),
  provinsi_id: z.number().int().nullable().optional(),
  kode_kabupaten: z.number().int().nullable().optional(),
  kabupaten_id: z.number().int().nullable().optional(),
  foto_lambang: z.string().max(191).nullable().optional(),
  foto_peta: z.string().max(191).nullable().optional(),
  jml_kecamatan: z.number().int().nullable().optional(),
  jml_kecamatan_bulan: z.number().int().nullable().optional(),
  jml_kecamatan_tahun: z.number().int().nullable().optional(),
  jml_kelurahan_desa: z.number().int().nullable().optional(),
  jml_kelurahan_desa_bulan: z.number().int().nullable().optional(),
  jml_kelurahan_desa_tahun: z.number().int().nullable().optional(),
  jml_penduduk_laki: z.number().int().nullable().optional(),
  jml_penduduk_laki_bulan: z.number().int().nullable().optional(),
  jml_penduduk_laki_tahun: z.number().int().nullable().optional(),
  jml_penduduk_perempuan: z.number().int().nullable().optional(),
  jml_penduduk_perempuan_bulan: z.number().int().nullable().optional(),
  jml_penduduk_perempuan_tahun: z.number().int().nullable().optional(),
  tahun_visi_misi_mulai: z.number().int().nullable().optional(),
  tahun_visi_misi_selesai: z.number().int().nullable().optional(),
  visi: z.string().nullable().optional(),
  misi: z.string().nullable().optional(),
})

export const ProfilPemdaCreateSchema = ProfilPemdaBaseSchema
export const ProfilPemdaEditSchema = ProfilPemdaBaseSchema

export type ProfilPemdaCreateDTO = z.infer<typeof ProfilPemdaCreateSchema>
export type ProfilPemdaEditDTO = z.infer<typeof ProfilPemdaEditSchema>
