import { ChevronRight } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarGroup,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { useSidebarNav } from "@/hooks/useSidebarNav"
import DynamicIcon from "../DynamicIcon"
import { Link } from "react-router-dom"

export function AppSidebar() {
  const navigation = useSidebarNav()

  return (
    <Sidebar className="text-white">
      {/* Header */}
      <SidebarHeader className="border-b border-white/10 px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 px-1">
              <img
                src="/vite.svg"
                alt="EPS-POS Logo"
                className="h-12 w-12 rounded-lg object-contain"
              />

              <div className="flex flex-col">
                <span className="text-sm leading-tight font-bold text-white">
                  EPS-POS
                </span>

                <span className="text-xs text-white/70">
                  Enterprise Control Plane System
                </span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarMenu className="space-y-2">
            {navigation.map((menu, index) => {
              const hasChildren = menu.items && menu.items.length > 0

              return hasChildren ? (
                <Collapsible key={`${menu.label}-${index}`} asChild>
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton className="group rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                        <MenuIcon name={menu.icon} />
                        <span className="ml-1 flex-1 text-sm font-medium">
                          {menu.label}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-white/60 transition-transform group-data-[state=open]:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <SidebarMenuSub className="ml-4 border-l border-white/10 pt-2">
                        {menu.items.map((child) => (
                          <SidebarMenuSubItem key={child.title}>
                            <SidebarMenuSubButton
                              asChild
                              className="hover:bg-white/5"
                            >
                              <Link
                                to={child.path || ""}
                                className="flex w-full items-center gap-2"
                              >
                                <DynamicIcon
                                  name={child.icon}
                                  className="h-3.5 w-3.5 shrink-0 fill-none text-white"
                                />
                                <span className="text-white/80 group-hover:text-white">
                                  {child.title}
                                </span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={`${menu.label}-${index}`}>
                  <SidebarMenuButton
                    asChild
                    className="group rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Link
                      to={menu.path || ""}
                      className="flex w-full items-center gap-2"
                    >
                      <MenuIcon name={menu.icon} />
                      <span className="flex-1 text-sm font-medium">
                        {menu.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

const MenuIcon = ({ name }: { name?: string }) => (
  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A2F55] transition-colors group-hover:bg-white/10">
    <DynamicIcon name={name} className="h-4 w-4" />
  </span>
)
