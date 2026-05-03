import * as Icons from "lucide-react"

interface DynamicIconProps extends React.SVGProps<SVGSVGElement> {
  name?: string
  className?: string
}

const DynamicIcon = ({ name, className, ...props }: DynamicIconProps) => {
  const LucideIcon = name ? (Icons as any)[name] : null
  const FallbackIcon = Icons.FileText

  const Icon = LucideIcon ?? FallbackIcon

  return (
    <Icon
      className={className}
      {...props}
      strokeWidth={props.strokeWidth || 2}
    />
  )
}

export default DynamicIcon
