import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface FormSectionProps {
  icon: React.ReactNode
  title: string
  badge?: string
  iconColor?: string // tailwind bg class, e.g. "bg-blue-500"
  children: React.ReactNode
  className?: string
}

export function FormSection({
  icon,
  title,
  badge,
  iconColor = "bg-primary",
  children,
  className,
}: FormSectionProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
          {/* icon badge */}
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-sm",
              iconColor
            )}
          >
            {icon}
          </div>

          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-wide text-foreground">
              {title}
            </h3>
            {badge && (
              <Badge variant="secondary" className="text-[10px] font-normal">
                {badge}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  )
}

// ── FieldGroup — optional helper untuk mengelompokkan beberapa input ──────────
interface FieldGroupProps {
  label: string
  children: React.ReactNode
  className?: string
}

export function FieldGroup({ label, children, className }: FieldGroupProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <p className="text-[10px] font-semibold tracking-widest text-muted-foreground/60 uppercase">
        {label}
      </p>
      <div className="rounded-lg border border-dashed border-border/60 bg-muted/20 p-3">
        {children}
      </div>
    </div>
  )
}
