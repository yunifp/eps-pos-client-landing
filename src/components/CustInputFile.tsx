import * as React from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ImageIcon, X } from "lucide-react"

interface CustInputFileProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string
  error?: boolean
  errorMessage?: string
  id?: string
  isRequired?: boolean
  onClear?: () => void
}

export const CustInputFile = React.forwardRef<
  HTMLInputElement,
  CustInputFileProps
>(
  (
    {
      className,
      label,
      error,
      errorMessage,
      id,
      isRequired,
      onClear,
      onChange,
      ...props
    },
    ref
  ) => {
    const [preview, setPreview] = React.useState<string | null>(null)
    const [fileName, setFileName] = React.useState<string | null>(null)
    const inputRef = React.useRef<HTMLInputElement | null>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        setFileName(file.name)
        const url = URL.createObjectURL(file)
        setPreview(url)
      }
      onChange?.(e)
    }

    const handleClear = () => {
      setPreview(null)
      setFileName(null)
      if (inputRef.current) inputRef.current.value = ""
      onClear?.()
    }

    // Cleanup object URL
    React.useEffect(() => {
      return () => {
        if (preview) URL.revokeObjectURL(preview)
      }
    }, [preview])

    return (
      <div className="space-y-1.5">
        {label && (
          <Label htmlFor={id}>
            {label}
            {isRequired && <span className="ml-1 text-destructive">*</span>}
          </Label>
        )}

        <div className="flex flex-col gap-3">
          {/* Input */}
          <div className="flex items-center gap-2">
            <Input
              id={id}
              ref={(node) => {
                inputRef.current = node
                if (typeof ref === "function") ref(node)
                else if (ref) ref.current = node
              }}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/svg+xml"
              className={cn(
                "cursor-pointer text-sm",
                error && "border-destructive",
                className
              )}
              onChange={handleChange}
              {...props}
            />
            {fileName && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-9 w-9 shrink-0 text-muted-foreground hover:text-destructive"
                onClick={handleClear}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Preview */}
          {preview ? (
            <div className="relative w-fit">
              <img
                src={preview}
                alt="Preview"
                className="h-24 w-24 rounded-xl border object-cover shadow-sm"
              />
              <button
                type="button"
                onClick={handleClear}
                className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white shadow-sm hover:opacity-90"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div
              className={cn(
                "flex h-24 w-24 items-center justify-center rounded-xl border border-dashed bg-muted/40",
                error && "border-destructive"
              )}
            >
              <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
            </div>
          )}
        </div>

        {error && errorMessage && (
          <p className="text-xs text-destructive">{errorMessage}</p>
        )}
      </div>
    )
  }
)

CustInputFile.displayName = "CustInputFile"
