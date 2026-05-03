;<Card className="lg:col-span-2">
  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
    <CardContent className="space-y-6">
      {/* ================= INFORMASI DASAR ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Informasi Dasar
        </h3>
        <div className="mt-2 grid gap-4 md:grid-cols-2">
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
            id="tahun_visi_misi_mulai"
            label="Tahun Visi Misi Mulai"
            type="number"
            {...register("tahun_visi_misi_mulai", {
              valueAsNumber: true,
            })}
            error={!!errors.tahun_visi_misi_mulai}
            errorMessage={errors.tahun_visi_misi_mulai?.message}
          />

          <CustInput
            id="tahun_visi_misi_selesai"
            label="Tahun Visi Misi Selesai"
            type="number"
            {...register("tahun_visi_misi_selesai", {
              valueAsNumber: true,
            })}
            error={!!errors.tahun_visi_misi_selesai}
            errorMessage={errors.tahun_visi_misi_selesai?.message}
          />
        </div>
      </div>

      {/* ================= WILAYAH ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Wilayah
        </h3>
        <div className="mt-2 grid gap-4 md:grid-cols-2">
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
      </div>

      {/* ================= STATISTIK KECAMATAN ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Statistik Kecamatan
        </h3>
        <div className="mt-2 grid gap-4 md:grid-cols-3">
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
            {...register("jml_kecamatan_bulan", {
              valueAsNumber: true,
            })}
          />
          <CustInput
            id="jml_kecamatan_tahun"
            label="Kecamatan (Tahun)"
            type="number"
            {...register("jml_kecamatan_tahun", {
              valueAsNumber: true,
            })}
          />
        </div>
      </div>

      {/* ================= STATISTIK DESA ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Statistik Desa/Kelurahan
        </h3>
        <div className="mt-2 grid gap-4 md:grid-cols-3">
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
      </div>

      {/* ================= PENDUDUK ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Statistik Penduduk
        </h3>
        <div className="mt-2 grid gap-4 md:grid-cols-3">
          <CustInput
            id="jml_penduduk_laki"
            label="Laki-laki"
            type="number"
            {...register("jml_penduduk_laki", { valueAsNumber: true })}
          />
          <CustInput
            id="jml_penduduk_laki_bulan"
            label="Laki-laki (Bulan)"
            type="number"
            {...register("jml_penduduk_laki_bulan", {
              valueAsNumber: true,
            })}
          />
          <CustInput
            id="jml_penduduk_laki_tahun"
            label="Laki-laki (Tahun)"
            type="number"
            {...register("jml_penduduk_laki_tahun", {
              valueAsNumber: true,
            })}
          />

          <CustInput
            id="jml_penduduk_perempuan"
            label="Perempuan"
            type="number"
            {...register("jml_penduduk_perempuan", {
              valueAsNumber: true,
            })}
          />
          <CustInput
            id="jml_penduduk_perempuan_bulan"
            label="Perempuan (Bulan)"
            type="number"
            {...register("jml_penduduk_perempuan_bulan", {
              valueAsNumber: true,
            })}
          />
          <CustInput
            id="jml_penduduk_perempuan_tahun"
            label="Perempuan (Tahun)"
            type="number"
            {...register("jml_penduduk_perempuan_tahun", {
              valueAsNumber: true,
            })}
          />
        </div>
      </div>

      {/* ================= VISI MISI ================= */}
      <div>
        <h3 className="border-b pb-2 text-sm font-medium text-muted-foreground">
          Visi & Misi
        </h3>
        <div className="mt-2 space-y-4">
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
      </div>
    </CardContent>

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
  </form>
</Card>
