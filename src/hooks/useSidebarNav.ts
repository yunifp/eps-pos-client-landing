import { useAuthStore } from "@/stores/authStore"
import type { NavSection } from "@/types/nav"

export const useSidebarNav = () => {
  const menus = useAuthStore((state) => state.menus)

  const dynamicSections: NavSection[] = (menus || []).map((parent) => ({
    label: parent.name,
    icon: parent.icon || "Folder",
    path: parent.url?.startsWith("/") ? parent.url : `/${parent.url}`, // ← tambah ini
    items: (parent.children || []).map((child: any) => ({
      title: child.name,
      icon: child.icon || "FileText",
      path: child.url.startsWith("/") ? child.url : `/${child.url}`,
    })),
  }))

  return [...dynamicSections]
}
