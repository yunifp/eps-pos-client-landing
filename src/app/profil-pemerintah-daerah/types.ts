export type IProfilPemda = {
  id: number
  nama_pemda: string
  kode_provinsi?: number | null
  provinsi_id?: number | null
  kode_kabupaten?: number | null
  kabupaten_id?: number | null
  foto_lambang?: string | null
  foto_peta?: string | null
  jml_kecamatan?: number | null
  jml_kecamatan_bulan?: number | null
  jml_kecamatan_tahun?: number | null
  jml_kelurahan_desa?: number | null
  jml_kelurahan_desa_bulan?: number | null
  jml_kelurahan_desa_tahun?: number | null
  jml_penduduk_laki?: number | null
  jml_penduduk_laki_bulan?: number | null
  jml_penduduk_laki_tahun?: number | null
  jml_penduduk_perempuan?: number | null
  jml_penduduk_perempuan_bulan?: number | null
  jml_penduduk_perempuan_tahun?: number | null
  tahun_visi_misi_mulai?: number | null
  tahun_visi_misi_selesai?: number | null
  visi?: string | null
  misi?: string | null

  created_at?: string | null
  updated_at?: string | null
}

export type PaginatedProfilPemdaResponse = {
  result: IProfilPemda[]
  total: number
  current_page: number
  total_pages: number
}
