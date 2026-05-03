import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeletePlan, useGetPlans } from "../hooks"
import type { IPlan } from "../types"
import { PlanCard } from "../components/PlanCard"

const PlanList = () => {
  const navigate = useNavigate()

  const { data: response } = useGetPlans()

  const plans = response?.data || []

  const [selectedPlan, setSelectedPlan] = useState<IPlan | null>(null)

  const deleteMutation = useDeletePlan()

  return (
    <>
      <PageHeader
        title="Daftar Plan"
        description="Kelola paket berlangganan, biaya, dan batas penggunaan untuk setiap tenant"
      />

      <div className="mt-6">
        <div className="flex w-full justify-end">
          <Button
            className="cursor-pointer"
            onClick={() => navigate("/plans/create")}
          >
            <Plus className="mr-2 h-4 w-4" />
            Tambah
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onEdit={(plan) => navigate(`/plans/${plan.id}/edit`)}
              onDelete={(plan) => setSelectedPlan(plan)}
            />
          ))}
        </div>
      </div>

      <DeleteConfirmModal
        open={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onConfirm={() => {
          if (selectedPlan) {
            deleteMutation.mutate(selectedPlan.id, {
              onSuccess: () => setSelectedPlan(null),
            })
          }
        }}
      />
    </>
  )
}
export default PlanList
