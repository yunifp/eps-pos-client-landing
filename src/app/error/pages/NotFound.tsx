import { Link, useNavigate } from "react-router-dom"
import { MoveLeft, Home, FileQuestion } from "lucide-react"
import { Button } from "@/components/ui/button"

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
      {/* Container Utama */}
      <div className="text-center">
        {/* Ilustrasi Icon */}
        <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-sm">
          <FileQuestion className="h-16 w-16 text-primary" />

          <div className="absolute -top-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 font-bold text-white shadow-lg">
            404
          </div>
        </div>

        {/* Text Content */}
        <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
          Halaman Tidak Ditemukan
        </h1>

        <p className="mx-auto mb-8 max-w-md text-lg text-slate-600">
          Mohon maaf, halaman yang Anda cari tidak tersedia atau telah
          dipindahkan dalam sistem{" "}
          <span className="font-semibold text-primary">EPS-POS</span>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex w-full items-center gap-2 border-primary text-primary hover:bg-primary/5 sm:w-auto"
          >
            <MoveLeft className="h-4 w-4" />
            Kembali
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

export default NotFound
