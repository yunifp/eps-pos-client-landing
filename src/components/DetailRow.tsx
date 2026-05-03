function DetailRow({
  label,
  value,
  valueNode,
  icon: Icon,
}: {
  label: string
  value?: string | null
  valueNode?: React.ReactNode
  icon?: React.ElementType
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5">
        {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
      <p className="text-sm font-medium">
        {valueNode ?? value ?? (
          <span className="font-normal text-muted-foreground">-</span>
        )}
      </p>
    </div>
  )
}
export default DetailRow
