import React from "react"
import { Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CUsernameInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: boolean
  errorMessage?: string
  id?: string
  description?: React.ReactNode
}

export const CUsernameInput = React.forwardRef<
  HTMLInputElement,
  CUsernameInputProps
>(
  (
    { className, label, error, errorMessage, id, description, ...props },
    ref
  ) => {
    return (
      <div className="grid items-start gap-1">
        {label && (
          <Label htmlFor={id} className="leading-5">
            {label}
          </Label>
        )}

        {/* Wrapper untuk ikon + input */}
        <div className="relative">
          <Mail
            className={cn(
              "absolute top-1/2 left-3 -translate-y-1/2 text-gray-400",
              error && "text-red-500"
            )}
            size={18}
          />
          <Input
            id={id}
            ref={ref}
            className={cn(
              "pl-10 focus-visible:ring focus-visible:ring-primary",
              error && "border-red-500 focus-visible:ring-red-400",
              className
            )}
            {...props}
          />
        </div>

        {description}
        {error && errorMessage && (
          <p className="text-xs text-red-500">{errorMessage}</p>
        )}
      </div>
    )
  }
)

CUsernameInput.displayName = "CUsernameInput"
