import z from "zod"

const PlanBaseSchema = z.object({
  name: z
    .string()
    .min(3, "Nama plan minimal 3 karakter")
    .max(50, "Nama plan terlalu panjang"),

  commitmentFee: z
    .number({ error: "Commitment fee wajib diisi" })
    .nonnegative("Biaya tidak boleh negatif"),

  serviceFeePerTrx: z
    .number({ error: "Service fee wajib diisi" })
    .nonnegative("Biaya per transaksi tidak boleh negatif"),

  maxBranches: z
    .number()
    .int("Jumlah cabang harus bilangan bulat")
    .min(1, "Minimal harus memiliki 1 cabang"),

  dailyTrxLimit: z
    .number()
    .int("Limit transaksi harus bilangan bulat")
    .min(1, "Limit transaksi minimal 1"),
})

export const PlanCreateSchema = PlanBaseSchema

export const PlanEditSchema = PlanBaseSchema

export type PlanCreateDTO = z.infer<typeof PlanCreateSchema>
export type PlanEditDTO = z.infer<typeof PlanEditSchema>
