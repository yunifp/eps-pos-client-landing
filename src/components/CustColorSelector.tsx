import { useState, useRef, useEffect } from "react"
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const PRESET_COLORS = [
  "#0F9485", // teal
  "#7C3AED", // violet
  "#E11D48", // rose
  "#2563EB", // blue
  "#D97706", // amber
  "#059669", // emerald
  "#DC2626", // red
  "#7C3AED", // purple
  "#0891B2", // cyan
  "#65A30D", // lime
  "#C2410C", // orange
  "#1E293B", // slate dark
]

interface CustColorSelectorProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label?: string
  error?: FieldError
  isRequired?: boolean
}

export function CustColorSelector<T extends FieldValues>({
  name,
  control,
  label,
  error,
  isRequired,
}: CustColorSelectorProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <ColorSelectorInput
          label={label}
          error={error}
          isRequired={isRequired}
          value={field.value}
          onChange={field.onChange}
        />
      )}
    />
  )
}

function ColorSelectorInput({
  label,
  error,
  isRequired,
  value,
  onChange,
}: {
  label?: string
  error?: FieldError
  isRequired?: boolean
  value: string
  onChange: (val: string) => void
}) {
  const [inputVal, setInputVal] = useState(value || "")
  const nativeRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInputVal(value || "")
  }, [value])

  const isValidHex = (val: string) => /^#([0-9A-Fa-f]{6})$/.test(val)

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value
    if (val && !val.startsWith("#")) val = `#${val}`
    setInputVal(val)
    if (isValidHex(val)) onChange(val)
  }

  const handleNativePicker = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.target.value)
    onChange(e.target.value)
  }

  const handlePreset = (color: string) => {
    setInputVal(color)
    onChange(color)
  }

  const activeColor = isValidHex(inputVal) ? inputVal : null

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <Label>
          {label}
          {isRequired && <span className="ml-1 text-destructive">*</span>}
        </Label>
      )}

      {/* Input + native picker */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            value={inputVal}
            onChange={handleTextChange}
            placeholder="#0F9485"
            maxLength={7}
            className={cn(
              "pl-10 font-mono",
              error && "border-destructive focus-visible:ring-destructive"
            )}
          />
          <button
            type="button"
            onClick={() => nativeRef.current?.click()}
            className="absolute top-1/2 left-2.5 h-5 w-5 -translate-y-1/2 rounded-sm border border-border transition-all hover:scale-110"
            style={{ background: activeColor ?? "#e5e7eb" }}
          />
          <input
            ref={nativeRef}
            type="color"
            value={activeColor ?? "#0F9485"}
            onChange={handleNativePicker}
            className="sr-only"
          />
        </div>
      </div>

      {/* Preset swatches */}
      <div className="flex flex-wrap gap-2 pt-1">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => handlePreset(color)}
            className={cn(
              "h-6 w-6 rounded-md border-2 transition-all hover:scale-110",
              inputVal === color
                ? "scale-110 border-foreground"
                : "border-transparent"
            )}
            style={{ background: color }}
            title={color}
          />
        ))}
      </div>

      {error && <p className="text-xs text-destructive">{error.message}</p>}
    </div>
  )
}
