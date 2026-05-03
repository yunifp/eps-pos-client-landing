import * as React from "react"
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
;``

interface Option {
  value: string | number
  label: string
}

interface CustSearchableSelectProps<T extends FieldValues> {
  name: Path<T> // Menjamin 'name' ada di dalam schema form
  control: Control<T> // Menghubungkan control dengan schema form
  label?: string
  options: Option[]
  placeholder?: string
  error?: FieldError
  className?: string
  isRequired?: boolean
}
const Combobox = React.forwardRef<
  React.ElementRef<typeof Button>,
  React.ComponentPropsWithoutRef<typeof Button> & {
    options: Option[]
    placeholder: string
    value: string | number | null | undefined
    onValueChange: (value: string) => void
  }
>(
  (
    { className, options, placeholder, value, onValueChange, ...props },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)

    const selectedOption = options.find(
      (option) => option.value.toString() === value?.toString()
    )

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild ref={ref}>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn("w-full justify-between font-normal", className)}
            {...props}
          >
            {selectedOption ? selectedOption.label : placeholder}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        {/* Tambahkan align="start" dan w-[--radix-popover-trigger-width] agar lebar popover sama dengan button */}
        <PopoverContent className="z-9999 w-[--radix-popover-trigger-width] p-0 shadow-md">
          <Command>
            <CommandInput
              placeholder={`Cari ${placeholder.toLowerCase()}...`}
              className="h-9"
            />
            <CommandList>
              <CommandEmpty>Data tidak ditemukan.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => {
                      onValueChange(option.value.toString())
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value?.toString() === option.value.toString()
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    {option.label}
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
Combobox.displayName = "Combobox"

// Jadikan komponen ini Generic
export const CustSearchableSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = "Pilih opsi",
  error,
  className = "",
  isRequired = false,
}: CustSearchableSelectProps<T>) => {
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
          <Combobox
            className={cn(
              "focus-visible:ring focus-visible:ring-primary",
              error && "border-red-500"
            )}
            options={options}
            placeholder={placeholder}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  )
}
