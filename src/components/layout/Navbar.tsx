import { useEffect, useState } from "react"
import { Bell, Calendar, HelpCircle, LogOut, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"
import authService from "@/app/auth/services"
import { SidebarTrigger } from "../ui/sidebar"

const notifications = [
  {
    id: 1,
    title: "Transaksi baru masuk",
    desc: "Order #TRX-2041 menunggu konfirmasi",
    time: "2 mnt lalu",
    unread: true,
  },
  {
    id: 2,
    title: "Laporan siap diunduh",
    desc: "Laporan Q2 2025 sudah bisa diakses",
    time: "1 jam lalu",
    unread: true,
  },
  {
    id: 3,
    title: "Pengguna baru terdaftar",
    desc: "12 pengguna baru bergabung hari ini",
    time: "3 jam lalu",
    unread: false,
  },
]

function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex h-8.5 w-50 items-center gap-2 rounded-lg border bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:border-border hover:bg-muted"
    >
      <Search size={13} className="shrink-0" />
      <span className="flex-1 text-left">Cari...</span>
      <kbd className="rounded bg-muted px-1 py-0.5 font-mono text-[10px] text-muted-foreground/70">
        Ctrl + K
      </kbd>
    </button>
  )
}

function IconBtn({
  icon: Icon,
  tooltip,
  children,
}: {
  icon: React.ElementType
  tooltip: string
  children?: React.ReactNode
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="relative flex h-8.5 w-8.5 items-center justify-center rounded-lg border bg-background text-muted-foreground transition-colors hover:bg-muted">
            <Icon size={15} />
            {children}
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-xs">
          {tooltip}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function Navbar() {
  const userName = useAuthStore((state) => state.user?.username)
  const email = useAuthStore((state) => state.user?.email)
  const userInitials = userName
    ?.split(" ")
    .map((word) => word[0])
    .join("")
  const notificationCount = 12

  const [cmdOpen, setCmdOpen] = useState(false)

  const navigate = useNavigate()

  const clearAuth = useAuthStore((state) => state.clearAuth)

  const handleLogout = async () => {
    try {
      await authService.logout()
    } catch (error) {
    } finally {
      clearAuth()
      localStorage.removeItem("auth-storage")
      navigate("/auth/login")
    }
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handler)

    return () => {
      window.removeEventListener("keydown", handler)
    }
  }, [])

  return (
    <>
      <header className="flex h-13.5 shrink-0 items-center gap-4 border-b bg-background px-6">
        <SidebarTrigger />
        {/* Right: actions */}
        <div className="ml-auto flex items-center gap-2">
          <SearchButton onClick={() => setCmdOpen(true)} />

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative flex h-8.5 w-8.5 items-center justify-center rounded-lg border bg-background text-muted-foreground transition-colors hover:bg-muted">
                <Bell size={15} />
                {notificationCount > 0 && (
                  <span className="absolute top-1.75 right-1.75 flex h-1.75 w-1.75 items-center justify-center rounded-full border-[1.5px] border-background bg-destructive" />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                <span>Notifikasi</span>
                {notificationCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="h-4 px-1.5 text-[10px]"
                  >
                    {notificationCount} baru
                  </Badge>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className="flex flex-col items-start gap-0.5 py-2.5"
                >
                  <div className="flex w-full items-start gap-2">
                    {n.unread && (
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    )}
                    {!n.unread && (
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.desc}</p>
                    </div>
                  </div>
                  <p className="ml-3.5 text-[11px] text-muted-foreground/60">
                    {n.time}
                  </p>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="justify-center text-xs text-muted-foreground">
                Lihat semua notifikasi
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <IconBtn icon={Calendar} tooltip="Kalender" />
          <IconBtn icon={HelpCircle} tooltip="Bantuan" />

          <div className="h-5 w-px bg-border" />

          {/* User avatar */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-foreground text-[11px] font-medium text-background transition-all hover:ring-2 hover:ring-border">
                {userInitials}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel className="font-normal">
                <p className="font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{email}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/profil")}>
                Profil saya
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/ubah-password")}>
                Ubah password
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {/* Trigger Logout di sini */}
              <DropdownMenuItem
                className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
                onSelect={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />{" "}
                {/* Opsional: tambah icon */}
                Keluar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Command palette */}
      <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <CommandInput placeholder="Cari halaman, pengguna, transaksi..." />
        <CommandList>
          <CommandEmpty>Tidak ada hasil.</CommandEmpty>
          <CommandGroup heading="Halaman">
            <CommandItem>Dashboard</CommandItem>
            <CommandItem>Transaksi</CommandItem>
            <CommandItem>Pengguna</CommandItem>
            <CommandItem>Laporan</CommandItem>
            <CommandItem>Pengaturan</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Aksi cepat">
            <CommandItem>Tambah pengguna baru</CommandItem>
            <CommandItem>Ekspor laporan</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export default Navbar
