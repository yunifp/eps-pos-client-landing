interface NavChild {
  title: string
  path: string
}

interface NavItemBase {
  title: string
  icon: string
}

interface NavItemLink extends NavItemBase {
  path: string
  badge?: string
  badgeVariant?: string
  children?: never
}

interface NavItemCollapsible extends NavItemBase {
  children: NavChild[]
  path?: never
  badge?: never
}

type NavItem = NavItemLink | NavItemCollapsible

export interface NavSection {
  label: string
  items: NavItem[]
  icon?: string
  path?: string
}
