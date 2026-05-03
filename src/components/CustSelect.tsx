import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface Option {
  label: string
  value: string | number
}

interface CustSelectProps<T extends FieldValues> {
  name: Path<T> // Agar 'name' tervalidasi sesuai field di schema
  control: Control<T> // Menghubungkan tipe control dengan schema
  label: string
  options: Option[]
  placeholder?: string
  error?: any // Gunakan any atau FieldError
  className?: string
  isRequired?: boolean
}

export const CustSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = "Pilih opsi",
  error,
  className = "",
  isRequired = false,
}: CustSelectProps<T>) => {
  return (
    <div className={`grid items-center gap-1 ${className}`}>
      <Label htmlFor={name as string}>
        {label}
        {isRequired && <span className="text-red-500">*</span>}
      </Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            key={field.value}
            value={field.value?.toString() ?? ""}
            onValueChange={(val) => field.onChange(val)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  )
}
