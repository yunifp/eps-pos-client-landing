import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface CustInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
  errorMessage?: string;
  id?: string;
  description?: React.ReactNode;
  isRequired?: boolean; // optional, default false
}

export const CustInput = React.forwardRef<HTMLInputElement, CustInputProps>(
  (
    {
      className,
      label,
      error,
      errorMessage,
      id,
      description,
      isRequired = false, // default value false
      ...props
    },
    ref,
  ) => {
    return (
      <div className="space-y-1">
        {label && (
          <Label htmlFor={id}>
            {label}
            {isRequired && <span className="text-red-500">*</span>}
          </Label>
        )}
        {/* <Input
          id={id}
          ref={ref}
          className={cn("bg-white", error && "border-red-500", className)}
          {...props}
        /> */}
        <Input
          id={id}
          ref={ref}
          className={cn(
            "bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
            error && "border-red-500",
            className,
          )}
          {...props}
        />

        {description}
        {error && errorMessage && (
          <p className="text-xs text-red-500">{errorMessage}</p>
        )}
      </div>
    );
  },
);

CustInput.displayName = "CustInput";
