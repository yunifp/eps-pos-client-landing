import * as React from "react"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Command as CommandPrimitive } from "cmdk"
import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form"
import { Label } from "@/components/ui/label"

type Option = {
  label: string
  value: string | number
}

interface CustMultipleProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label?: string
  options: Option[]
  placeholder?: string
  isRequired?: boolean
}

export function CustMultiple<T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = "Pilih data...",
  isRequired,
}: CustMultipleProps<T>) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [open, setOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState("")

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selectedValues = (field.value as (string | number)[]) || []

        const handleUnselect = (val: string | number) => {
          field.onChange(selectedValues.filter((v) => v !== val))
        }

        const handleSelect = (val: string | number) => {
          setInputValue("")
          if (selectedValues.includes(val)) {
            field.onChange(selectedValues.filter((v) => v !== val))
          } else {
            field.onChange([...selectedValues, val])
          }
        }

        return (
          <div className="flex w-full flex-col gap-1.5">
            {label && (
              <Label>
                {label}{" "}
                {isRequired && <span className="text-destructive">*</span>}
              </Label>
            )}

            <Command
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
              className="overflow-visible bg-transparent p-0"
            >
              <div className="group rounded-md border border-input px-2 py-1 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                <div className="flex flex-wrap gap-1">
                  {selectedValues.map((val) => {
                    const option = options.find((o) => o.value === val)
                    return (
                      <Badge
                        key={val}
                        variant="secondary"
                        className="hover:bg-secondary/80"
                      >
                        {option?.label}
                        <button
                          className="ml-1 rounded-full ring-offset-background outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleUnselect(val)
                          }
                          onMouseDown={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                          }}
                          onClick={() => handleUnselect(val)}
                        >
                          <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                        </button>
                      </Badge>
                    )
                  })}

                  <CommandPrimitive.Input
                    ref={inputRef}
                    value={inputValue}
                    onValueChange={setInputValue}
                    onBlur={() => setOpen(false)}
                    onFocus={() => setOpen(true)}
                    placeholder={selectedValues.length === 0 ? placeholder : ""}
                    className="flex-1 bg-transparent outline-none placeholder:text-xs placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div className="relative mt-2">
                {open && options.length > 0 && (
                  <div className="absolute top-0 z-10 w-full animate-in rounded-md border bg-popover text-popover-foreground shadow-md fade-in-0 outline-none zoom-in-95">
                    <CommandList>
                      <CommandGroup className="h-full max-h-60 overflow-auto">
                        {options
                          .filter((o) => !selectedValues.includes(o.value))
                          .map((option) => (
                            <CommandItem
                              key={option.value}
                              onMouseDown={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                              }}
                              onSelect={() => handleSelect(option.value)}
                              className="cursor-pointer"
                            >
                              {option.label}
                            </CommandItem>
                          ))}
                      </CommandGroup>
                    </CommandList>
                  </div>
                )}
              </div>
            </Command>
            {error && (
              <p className="text-xs font-medium text-destructive">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
