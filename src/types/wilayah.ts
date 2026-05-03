export type IProvinsi = {
  id: number
  kode_provinsi: string | null
  nama_provinsi: string
  created_at: Date | string | null
  updated_at: Date | string | null
  created_by: number | null
  updated_by: number | null
}

export type IKabkot = {
  id: number
  provinsi_id: number
  kode_kota: string | null
  nama_kota: string
  created_at: Date | string | null
  updated_at: Date | string | null
  provinsi?: IProvinsi
}
