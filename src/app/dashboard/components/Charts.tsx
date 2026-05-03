import { useEffect, useRef } from "react"
import Chart from "chart.js/auto"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Charts() {
  const chart1Ref = useRef<HTMLCanvasElement>(null)
  const chart2Ref = useRef<HTMLCanvasElement>(null)
  const chart3Ref = useRef<HTMLCanvasElement>(null)
  const chart4Ref = useRef<HTMLCanvasElement>(null)

  const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"
  const textColor = isDark ? "#9a9a9a" : "#888780"

  useEffect(() => {
    const charts: Chart[] = []

    if (chart1Ref.current) {
      charts.push(
        new Chart(chart1Ref.current, {
          type: "bar",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
            datasets: [
              {
                label: "Pendapatan",
                data: [1500000, 2100000, 1800000, 3200000, 2700000, 4100000],
                backgroundColor: "#1D9E75",
                borderRadius: 4,
                borderSkipped: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: {
                grid: { color: gridColor },
                ticks: { color: textColor, font: { size: 11 } },
              },
              y: {
                grid: { color: gridColor },
                ticks: {
                  color: textColor,
                  font: { size: 11 },
                  callback: (v) =>
                    "Rp " + (Number(v) / 1000000).toFixed(1) + "jt",
                },
              },
            },
          },
        })
      )
    }

    if (chart2Ref.current) {
      charts.push(
        new Chart(chart2Ref.current, {
          type: "doughnut",
          data: {
            labels: ["Aktif", "Pending", "Suspended", "Deleted"],
            datasets: [
              {
                data: [58, 25, 10, 7],
                backgroundColor: ["#1D9E75", "#EF9F27", "#E24B4A", "#888780"],
                borderWidth: 0,
                hoverOffset: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",
            plugins: { legend: { display: false } },
          },
        })
      )
    }

    if (chart3Ref.current) {
      charts.push(
        new Chart(chart3Ref.current, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
            datasets: [
              {
                label: "Tenant baru",
                data: [2, 4, 3, 7, 5, 9],
                borderColor: "#378ADD",
                backgroundColor: isDark
                  ? "rgba(55,138,221,0.12)"
                  : "rgba(55,138,221,0.08)",
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: "#378ADD",
                fill: true,
                tension: 0.4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: {
                grid: { color: gridColor },
                ticks: { color: textColor, font: { size: 11 } },
              },
              y: {
                grid: { color: gridColor },
                ticks: { color: textColor, font: { size: 11 }, stepSize: 1 },
                min: 0,
              },
            },
          },
        })
      )
    }

    if (chart4Ref.current) {
      charts.push(
        new Chart(chart4Ref.current, {
          type: "bar",
          data: {
            labels: ["Starter", "Business", "Enterprise"],
            datasets: [
              {
                label: "Jumlah tenant",
                data: [12, 8, 3],
                backgroundColor: ["#534AB7", "#378ADD", "#1D9E75"],
                borderRadius: 4,
                borderSkipped: false,
              },
            ],
          },
          options: {
            indexAxis: "y" as const,
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: {
                grid: { color: gridColor },
                ticks: { color: textColor, font: { size: 11 }, stepSize: 1 },
              },
              y: {
                grid: { display: false },
                ticks: { color: textColor, font: { size: 11 } },
              },
            },
          },
        })
      )
    }

    return () => charts.forEach((c) => c.destroy())
  }, [])

  const legendItem = (color: string, label: string, rounded = false) => (
    <span className="flex items-center gap-1" key={label}>
      <span
        className="inline-block h-2.5 w-2.5"
        style={{
          background: color,
          borderRadius: rounded ? "50%" : "2px",
        }}
      />
      <span className="text-xs text-muted-foreground">{label}</span>
    </span>
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Pendapatan Bulanan
            </CardTitle>
            <div className="flex flex-wrap gap-3">
              {legendItem("#1D9E75", "Pendapatan (Rp)")}
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-52 w-full">
              <canvas ref={chart1Ref} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status Tenant</CardTitle>
            <div className="flex flex-wrap gap-3">
              {legendItem("#1D9E75", "Aktif 58%", true)}
              {legendItem("#EF9F27", "Pending 25%", true)}
              {legendItem("#E24B4A", "Suspended 10%", true)}
              {legendItem("#888780", "Deleted 7%", true)}
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-52 w-full">
              <canvas ref={chart2Ref} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Pertumbuhan Tenant Baru
            </CardTitle>
            <div className="flex flex-wrap gap-3">
              {legendItem("#378ADD", "Tenant baru")}
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-52 w-full">
              <canvas ref={chart3Ref} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Distribusi Plan
            </CardTitle>
            <div className="flex flex-wrap gap-3">
              {legendItem("#534AB7", "Starter")}
              {legendItem("#378ADD", "Business")}
              {legendItem("#1D9E75", "Enterprise")}
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-52 w-full">
              <canvas ref={chart4Ref} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
