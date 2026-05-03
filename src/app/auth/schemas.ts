import { z } from "zod"

export const LoginSchema = z.object({
  email: z.string().min(1, "Email wajib diisi"),
  password: z.string().min(1, "Password wajib diisi"),
})

export type LoginDTO = z.infer<typeof LoginSchema>
