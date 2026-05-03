import type { FC } from "react"

type PageHeaderProps = {
  title: string
  description?: string
}

const PageHeader: FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col gap-0.5">
      <h1 className="text-xl font-semibold tracking-tight text-slate-900">
        {title}
      </h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

export default PageHeader
