import PageHeader from "@/components/PageHeader"
import { StatsCard } from "../../../components/StatsCard"
import { Charts } from "../components/Charts"

export function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        title="Dashboard"
        description="Selamat datang kembali. Berikut ringkasan data platform hari ini"
      />

      <StatsCard />

      <Charts />
    </div>
  )
}

export default Dashboard
