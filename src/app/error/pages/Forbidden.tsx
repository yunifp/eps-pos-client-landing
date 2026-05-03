import { Link, useNavigate } from "react-router-dom"
import { MoveLeft, Home, LockKeyhole, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

const Forbidden = () => {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
      {/* Container Utama */}
      <div className="text-center">
        {/* Ilustrasi Icon */}
        <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-sm">
          <ShieldAlert className="h-16 w-16 text-red-600" />

          <div className="absolute -top-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold text-white shadow-lg">
            <LockKeyhole className="h-5 w-5" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Akses Terbatas
        </h1>

        <div className="mx-auto mb-8 max-w-md">
          <p className="text-lg text-slate-600">
            Maaf, Anda tidak memiliki izin yang cukup untuk mengakses halaman
            ini di sistem{" "}
            <span className="font-semibold text-primary">EPS-POS</span>.
          </p>

          <p className="mt-2 text-sm font-medium text-red-500">
            Error Code: 403 Forbidden
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex w-full items-center gap-2 border-slate-300 text-slate-700 hover:bg-slate-200 sm:w-auto"
          >
            <MoveLeft className="h-4 w-4" />
            Kembali ke Halaman Sebelumnya
          </Button>

          <Button
            asChild
            className="flex w-full items-center gap-2 bg-primary text-white hover:bg-primary/90 sm:w-auto"
          >
            <Link to="/dashboard">
              <Home className="h-4 w-4" />
              Ke Dashboard EPS-POS
            </Link>
          </Button>
        </div>

        {/* Info Tambahan */}
        <p className="mt-8 text-xs text-slate-500">
          Jika Anda merasa ini adalah kesalahan, silakan hubungi administrator
          EPS-POS.
        </p>
      </div>

      {/* Footer Branding */}
      <div className="mt-16 flex items-center gap-3 opacity-50">
        <img
          src="/vite.svg"
          alt="EPS-POS Logo"
          className="h-10 w-10 grayscale"
        />

        <div className="flex flex-col text-left">
          <span className="text-xs leading-tight font-bold uppercase">
            EPS-POS
          </span>
          <span className="text-[10px]">Enterprise Control Plane System</span>
        </div>
      </div>
    </div>
  )
}

export default Forbidden
