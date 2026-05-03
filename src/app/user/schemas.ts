import { z } from "zod"

const UserBaseSchema = z.object({
  username: z.string().min(3, "Username minimal 3 karakter"),
  email: z.email().min(3, "Email minimal 3 karakter"),
  roles: z.array(z.string()).min(1, "Pilih minimal satu role"),
})

export const UserCreateSchema = UserBaseSchema.extend({
  password: z.string().min(6, "Password minimal 6 karakter"),
  confirm_password: z.string().min(6, "Password minimal 6 karakter"),
}).refine((data) => data.password === data.confirm_password, {
  message: "Konfirmasi password tidak cocok",
  path: ["confirm_password"],
})

export type UserCreateDTO = z.infer<typeof UserCreateSchema>

export const UserEditSchema = UserBaseSchema.extend({
  password: z
    .string()
    .min(6, "Password minimal 6 karakter")
    .optional()
    .or(z.literal("")),
  confirm_password: z
    .string()
    .min(6, "Konfirmasi password minimal 6 karakter")
    .optional()
    .or(z.literal("")),
}).refine((data) => !data.password || data.password === data.confirm_password, {
  message: "Konfirmasi password tidak cocok",
  path: ["confirm_password"],
})

export type UserEditDTO = z.infer<typeof UserEditSchema>
