import React from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CPasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
  errorMessage?: string;
  id?: string;
  description?: React.ReactNode;
}

export const CPasswordInput = React.forwardRef<
  HTMLInputElement,
  CPasswordInputProps
>(
  (
    { className, label, error, errorMessage, id, description, ...props },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
      <div className="grid items-start gap-1">
        {label && (
          <Label htmlFor={id} className="leading-5">
            {label}
          </Label>
        )}

        {/* Wrapper untuk ikon dan input */}
        <div className="relative">
          {/* Ikon Lock di kiri */}
          <Lock
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
              error && "text-red-500"
            )}
            size={18}
          />

          {/* Input Password */}
          <Input
            id={id}
            ref={ref}
            type={showPassword ? "text" : "password"}
            className={cn(
              "pl-10 pr-10 focus-visible:ring focus-visible:ring-primary",
              error && "border-red-500 focus-visible:ring-red-400",
              className
            )}
            {...props}
          />

          {/* Tombol Eye / EyeOff */}
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {description}
        {error && errorMessage && (
          <p className="text-xs text-red-500">{errorMessage}</p>
        )}
      </div>
    );
  }
);

CPasswordInput.displayName = "CPasswordInput";
