import { SidebarProvider } from "@/components/ui/sidebar"
import { Outlet } from "react-router-dom"
import { AppSidebar } from "./AppSidebar"
import Navbar from "./Navbar"
import { useAuthInitializer } from "@/hooks/useAuthInitializer"

export default function MainLayout() {
  const isInitialLoading = useAuthInitializer()

  // Jika sedang mengambil data menu (akibat refresh), tampilkan loading
  if (isInitialLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-2">
          {/* Anda bisa ganti dengan Spinner/Skeleton */}
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-sm font-medium text-slate-500">
            Sinkronisasi Menu...
          </p>
        </div>
      </div>
    )
  }

  return (
    <SidebarProvider>
      {/* 1. Tambahkan h-screen dan overflow-hidden di sini */}
      <div className="flex h-screen w-full overflow-hidden">
        <AppSidebar />

        {/* 2. Tambahkan h-screen untuk container utama */}
        <div className="flex h-screen flex-1 flex-col overflow-hidden">
          <div className="sticky top-0 z-50 flex-none">
            <Navbar />
          </div>

          {/* 3. Main area harus overflow-y-auto */}
          <main className="flex-1 overflow-y-auto bg-slate-100 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
