import * as React from "react"
import * as Icons from "lucide-react"
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

// Ambil semua nama icon lucide yang valid (komponen, bukan helper)
const LUCIDE_ICON_NAMES = Object.keys(Icons).filter(
  (key) =>
    /^[A-Z]/.test(key) && // Dimulai dengan huruf kapital (standar komponen)
    key !== "createLucideIcon" &&
    key !== "LucideProps" // Hindari tipe data
)

const DynamicIcon = ({
  name,
  className,
}: {
  name: string
  className?: string
}) => {
  const Icon = (Icons as any)[name]
  return Icon ? <Icon className={className} /> : null
}

interface IconComboboxProps {
  value: string | null | undefined
  onValueChange: (value: string) => void
  placeholder?: string
  error?: boolean
  className?: string
}

const IconCombobox = React.forwardRef<HTMLButtonElement, IconComboboxProps>(
  (
    { value, onValueChange, placeholder = "Pilih icon", error, className },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")

    const filtered = React.useMemo(
      () =>
        LUCIDE_ICON_NAMES.filter((name) =>
          name.toLowerCase().includes(search.toLowerCase())
        ).slice(0, 100), // batasi render agar tidak berat
      [search]
    )

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "w-full justify-between font-normal",
              error && "border-red-500",
              className
            )}
          >
            {value ? (
              <span className="flex items-center gap-2">
                <DynamicIcon name={value} className="h-4 w-4 shrink-0" />
                <span>{value}</span>
              </span>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[--radix-popover-trigger-width] p-0 shadow-md">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Cari icon..."
              className="h-9"
              value={search}
              onValueChange={setSearch}
            />
            <CommandList className="max-h-60">
              <CommandEmpty>Icon tidak ditemukan.</CommandEmpty>
              <CommandGroup>
                {filtered.map((name) => (
                  <CommandItem
                    key={name}
                    value={name}
                    onSelect={() => {
                      onValueChange(name)
                      setOpen(false)
                      setSearch("")
                    }}
                  >
                    <div className="flex flex-1 items-center gap-2">
                      <DynamicIcon name={name} className="h-4 w-4 shrink-0" />
                      <span className="text-sm">{name}</span>
                    </div>
                    <Check
                      className={cn(
                        "ml-2 h-4 w-4 shrink-0",
                        value === name ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }
)
IconCombobox.displayName = "IconCombobox"

interface CustSearchableIconProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label?: string
  placeholder?: string
  error?: FieldError
  className?: string
  isRequired?: boolean
}

export const CustSearchableIcon = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  error,
  className = "",
  isRequired = false,
}: CustSearchableIconProps<T>) => {
  return (
    <div className={cn("grid items-center gap-1", className)}>
      {label && (
        <Label htmlFor={name as string}>
          {label}
          {isRequired && <span className="ml-0.5 text-red-500">*</span>}
        </Label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <IconCombobox
            value={field.value}
            onValueChange={field.onChange}
            placeholder={placeholder}
            error={!!error}
          />
        )}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  )
}
