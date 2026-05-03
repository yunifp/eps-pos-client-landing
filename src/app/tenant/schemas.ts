import z from "zod"

const TenantBaseSchema = z.object({
  name: z.string().min(3, "Nama tenant minimal 3 karakter").max(100),
  slug: z
    .string()
    .min(3, "Slug minimal 3 karakter")
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda -"),
  planId: z.string().uuid("Plan tidak valid"),

  // Info
  description: z.string().max(500).optional(),
  email: z.string().email("Format email tidak valid").optional(),
  phone: z.string().max(20).optional(),
  address: z.string().max(255).optional(),
  website: z.string().url("Format URL tidak valid").optional(),

  // Lokalisasi
  timezone: z.string().optional(),
  locale: z.string().optional(),

  // Branding
  primaryColor: z
    .string()
    .regex(/^#([0-9A-Fa-f]{6})$/, "Format warna tidak valid")
    .optional(),
  logo: z
    .instanceof(FileList)
    .refine((files) => files.length > 0, "File wajib dipilih")
    .refine((files) => files[0]?.size <= 2 * 1024 * 1024, "Maksimal 2MB")
    .refine(
      (files) =>
        ["image/jpeg", "image/png", "image/webp", "image/svg+xml"].includes(
          files[0]?.type
        ),
      "Format harus JPG, PNG, WebP, atau SVG"
    )
    .optional(),
})

export const TenantCreateSchema = TenantBaseSchema

export const TenantEditSchema = TenantBaseSchema

export type TenantCreateDTO = z.infer<typeof TenantCreateSchema>
export type TenantEditDTO = z.infer<typeof TenantEditSchema>
