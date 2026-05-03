import PageHeader from "@/components/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Receipt,
  CalendarClock,
  LayoutDashboard,
  AlertCircle,
  Clock,
} from "lucide-react"
import { Link } from "react-router-dom"

const shortcuts = [
  {
    title: "Dashboard",
    description: "Lihat ringkasan dan statistik platform",
    icon: LayoutDashboard,
    to: "/dashboard",
    color: "#534AB7",
  },
  {
    title: "Tenant",
    description: "Kelola seluruh data tenant",
    icon: Building2,
    to: "/tenants",
    color: "#1D9E75",
  },
  {
    title: "Tagihan",
    description: "Kelola invoice pembayaran",
    icon: Receipt,
    to: "/invoices",
    color: "#EF9F27",
  },
  {
    title: "Langganan",
    description: "Kelola subscription tenant",
    icon: CalendarClock,
    to: "/subscriptions",
    color: "#378ADD",
  },
]

const alerts = [
  {
    type: "warning",
    message: "3 invoice akan kedaluwarsa dalam 24 jam",
    time: "Baru saja",
  },
  {
    type: "error",
    message: "2 tenant dalam status suspended",
    time: "1 jam lalu",
  },
  {
    type: "info",
    message: "5 tenant baru mendaftar minggu ini",
    time: "3 jam lalu",
  },
]

const alertVariant: Record<string, { className: string; icon: string }> = {
  warning: {
    className: "bg-yellow-50 border-yellow-200 text-yellow-800",
    icon: "⚠",
  },
  error: { className: "bg-red-50 border-red-200 text-red-800", icon: "!" },
  info: { className: "bg-blue-50 border-blue-200 text-blue-800", icon: "i" },
}

const Home = () => {
  const hour = new Date().getHours()
  const greeting =
    hour < 11
      ? "Selamat pagi"
      : hour < 15
        ? "Selamat siang"
        : hour < 18
          ? "Selamat sore"
          : "Selamat malam"

  return (
    <>
      <PageHeader
        title={`${greeting}, Admin`}
        description="Apa yang ingin kamu kelola hari ini?"
      />

      <div className="mt-6 flex flex-col gap-8">
        {/* Shortcut */}
        <section>
          <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Menu Utama
          </p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {shortcuts.map((item) => (
              <Link to={item.to} key={item.title}>
                <Card className="cursor-pointer transition-shadow hover:shadow-lg">
                  <CardContent className="flex flex-col gap-3 p-5">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{ background: `${item.color}18` }}
                    >
                      <item.icon
                        className="h-5 w-5"
                        style={{ color: item.color }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Alerts */}
        <section>
          <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Perhatian
          </p>
          <div className="flex flex-col gap-2">
            {alerts.map((alert, i) => (
              <div
                key={i}
                className={`flex items-center justify-between rounded-lg border px-4 py-3 ${alertVariant[alert.type].className}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">
                    {alertVariant[alert.type].icon}
                  </span>
                  <p className="text-sm">{alert.message}</p>
                </div>
                <div className="flex items-center gap-1 text-xs opacity-60">
                  <Clock className="h-3 w-3" />
                  {alert.time}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Info akun */}
        <section>
          <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Sesi Ini
          </p>
          <Card>
            <CardContent className="flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                  <AlertCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Administrator</p>
                  <p className="text-xs text-muted-foreground">
                    Login terakhir: hari ini
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className="border-green-200 bg-green-50 text-green-700"
              >
                Online
              </Badge>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  )
}

export default Home
