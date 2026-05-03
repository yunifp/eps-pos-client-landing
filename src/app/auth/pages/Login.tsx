import { Button } from "@/components/ui/button"
import { useState } from "react"
import { CUsernameInput } from "../components/CUsernameInput"
import { CPasswordInput } from "../components/CPasswordInput"
import { ImageCarousel } from "../components/ImageCarousel"
import { useNavigate } from "react-router-dom"
import { LoginSchema, type LoginDTO } from "../schemas"
import authService from "../services"
import { useAuthStore } from "@/stores/authStore"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "@/components/CustomToaster"

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const { setAuth } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDTO>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (values: LoginDTO) => {
    setIsLoading(true)
    try {
      const response = await authService.login(values)

      if (response.success && response.data) {
        setAuth(response.data.user)

        toast.success("Selamat datang kembali!")

        navigate("/dashboard")
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Terjadi kesalahan saat login"

      toast.error("Login Gagal", {
        description: errorMessage,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid h-screen overflow-hidden lg:grid-cols-5">
      {/* Kanan: form */}
      <div className="relative col-span-2 flex items-center justify-center p-6 lg:col-span-2">
        <div className="flex w-full max-w-md flex-col items-center">
          <img
            src="/vite.svg"
            alt="Logo EPS-POS"
            className="mb-4 h-16 w-16 object-contain"
          />

          <h1 className="mb-1 text-center text-xl leading-snug font-extrabold uppercase">
            EPS-POS
          </h1>

          <p className="text-center text-sm font-semibold text-gray-700">
            Enterprise Platform System - Provisioning & Operations Suite
          </p>

          <p className="mb-6 text-center text-sm font-semibold text-gray-700">
            Control Plane Multi-Tenant System
          </p>

          <div className="mb-6 h-[0.5px] w-full bg-gray-200" />

          <h5 className="mb-8 text-center text-slate-500">
            Masukkan kredensial Anda untuk mengakses control plane EPS-POS
          </h5>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
            <CUsernameInput
              label="Email"
              type="email"
              placeholder="Masukkan email Anda..."
              id="username"
              disabled={isLoading}
              {...register("email")}
              error={!!errors.email}
              errorMessage={errors.email?.message}
            />

            <CPasswordInput
              label="Password"
              placeholder="Masukkan password Anda..."
              disabled={isLoading}
              {...register("password")}
              error={!!errors.password}
              errorMessage={errors.password?.message}
            />

            <Button
              type="submit"
              className="w-full cursor-pointer"
              disabled={isLoading}
            >
              {isLoading ? "Memverifikasi..." : "Login ke EPS-POS"}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            EPS-POS - Enterprise Control Plane System <br />©{" "}
            {new Date().getFullYear()} - All Rights Reserved
          </p>
        </div>
      </div>

      {/* Kiri: carousel */}
      <div className="relative hidden h-screen overflow-hidden lg:col-span-3 lg:block">
        <ImageCarousel />
      </div>
    </div>
  )
}

export default Login
