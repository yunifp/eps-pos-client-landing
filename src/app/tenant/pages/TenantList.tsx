import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import DeleteConfirmModal from "@/components/DeleteConfirmModal"
import { useDeleteTenant, useGetTenants } from "../hooks"
import type { ITenant } from "../types"
import TenantCard from "../components/TenantCard"
import { DetailTenantSheet } from "../components/DetailTenantSheet"

const TenantList = () => {
  const navigate = useNavigate()

  const { data: response } = useGetTenants()

  const tenants = response?.data || []

  const [detailTenant, setDetailTenant] = useState<ITenant | null>(null)
  const [deleteTenant, setDeleteTenant] = useState<ITenant | null>(null)

  const deleteMutation = useDeleteTenant()

  return (
    <>
      <PageHeader
        title="Daftar Tenant"
        description="Kelola paket berlangganan, biaya, dan batas penggunaan untuk setiap tenant"
      />

      <div className="mt-6">
        <div className="flex w-full justify-end">
          <Button
            className="cursor-pointer"
            onClick={() => navigate("/tenants/create")}
          >
            <Plus className="mr-2 h-4 w-4" />
            Tambah
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tenants.map((tenant) => (
            <TenantCard
              key={tenant.id}
              tenant={tenant}
              onEdit={(tenant) => navigate(`/tenants/${tenant.id}/edit`)}
              onDelete={(tenant) => setDeleteTenant(tenant)}
              onDetail={(tenant) => setDetailTenant(tenant)}
            />
          ))}
        </div>
      </div>

      <DetailTenantSheet
        tenant={detailTenant}
        open={!!detailTenant}
        onClose={() => setDetailTenant(null)}
      />

      <DeleteConfirmModal
        open={!!deleteTenant}
        onClose={() => setDeleteTenant(null)}
        onConfirm={() => {
          if (deleteTenant) {
            deleteMutation.mutate(deleteTenant.id, {
              onSuccess: () => setDeleteTenant(null),
            })
          }
        }}
      />
    </>
  )
}
export default TenantList
