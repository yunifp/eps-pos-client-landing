import { useEffect, useRef, useCallback, type JSX, useState } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

type ToastType = "success" | "error" | "warning" | "info" | "default"

interface Toast {
  id: string
  type: ToastType
  title: string
  description?: string
  action?: { label: string; onClick: () => void }
  duration?: number
}

const icons: Record<ToastType, JSX.Element> = {
  success: (
    <svg viewBox="0 0 18 18" fill="none" className="h-4.5 w-4.5 shrink-0">
      <circle cx="9" cy="9" r="8.5" fill="#E1F5EE" stroke="#1D9E75" />
      <path
        d="M5.5 9l2.5 2.5 4.5-5"
        stroke="#0F6E56"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  error: (
    <svg viewBox="0 0 18 18" fill="none" className="h-4.5 w-4.5 shrink-0">
      <circle cx="9" cy="9" r="8.5" fill="#FCEBEB" stroke="#E24B4A" />
      <path
        d="M6 6l6 6M12 6l-6 6"
        stroke="#A32D2D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 18 18" fill="none" className="h-4.5 w-4.5 shrink-0">
      <path
        d="M9 1.5L16.5 15H1.5L9 1.5z"
        fill="#FAEEDA"
        stroke="#EF9F27"
        strokeWidth="1"
      />
      <path
        d="M9 7v4M9 12.5v.5"
        stroke="#854F0B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 18 18" fill="none" className="h-4.5 w-4.5 shrink-0">
      <circle cx="9" cy="9" r="8.5" fill="#E6F1FB" stroke="#378ADD" />
      <path
        d="M9 8v5M9 6v.5"
        stroke="#185FA5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  default: (
    <svg viewBox="0 0 18 18" fill="none" className="h-4.5 w-4.5 shrink-0">
      <circle cx="9" cy="9" r="8.5" fill="#F1EFE8" stroke="#888780" />
      <path
        d="M6 9h6M9 6v6"
        stroke="#5F5E5A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
}

const borderColors: Record<ToastType, string> = {
  success: "border-[#9FE1CB]",
  error: "border-[#F7C1C1]",
  warning: "border-[#FAC775]",
  info: "border-[#B5D4F4]",
  default: "border-border",
}

const progressColors: Record<ToastType, string> = {
  success: "bg-[#1D9E75]",
  error: "bg-[#E24B4A]",
  warning: "bg-[#EF9F27]",
  info: "bg-[#378ADD]",
  default: "bg-muted-foreground",
}

// ─── Store (global state sederhana tanpa Zustand) ───────────────────
type Listener = (toasts: Toast[]) => void
let _toasts: Toast[] = []
const _listeners = new Set<Listener>()

function notify() {
  _listeners.forEach((l) => l([..._toasts]))
}

export const toast = {
  show(toast: Omit<Toast, "id">) {
    const id = crypto.randomUUID()
    if (_toasts.length >= 3) _toasts.shift() // max 3 visible
    _toasts.push({ id, duration: 3000, ...toast })
    notify()
    return id
  },
  success: (title: string, opts?: Partial<Toast>) =>
    toast.show({ type: "success", title, ...opts }),
  error: (title: string, opts?: Partial<Toast>) =>
    toast.show({ type: "error", title, ...opts }),
  warning: (title: string, opts?: Partial<Toast>) =>
    toast.show({ type: "warning", title, ...opts }),
  info: (title: string, opts?: Partial<Toast>) =>
    toast.show({ type: "info", title, ...opts }),
  dismiss(id: string) {
    _toasts = _toasts.filter((t) => t.id !== id)
    notify()
  },
}

// ─── ToastItem ──────────────────────────────────────────────────────
function ToastItem({
  item,
  onDismiss,
}: {
  item: Toast
  onDismiss: (id: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(item.id), item.duration ?? 3000)
    return () => clearTimeout(timer)
  }, [item.id, item.duration, onDismiss])

  function dismiss() {
    ref.current?.classList.add(
      "animate-out",
      "slide-out-to-right-full",
      "fade-out-0"
    )
    setTimeout(() => onDismiss(item.id), 200)
  }

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex items-start gap-2.5 rounded-xl border bg-background px-3.5 py-3",
        "animate-in duration-300 fade-in-0 slide-in-from-right-full",
        "overflow-hidden shadow-sm",
        borderColors[item.type]
      )}
    >
      {/* icon */}
      <div className="mt-0.5">{icons[item.type]}</div>

      {/* body */}
      <div className="min-w-0 flex-1">
        <p className="text-[13px] leading-snug font-medium text-foreground">
          {item.title}
        </p>
        {item.description && (
          <p className="mt-0.5 text-[12px] leading-snug text-muted-foreground">
            {item.description}
          </p>
        )}
        {item.action && (
          <button
            onClick={item.action.onClick}
            className="mt-1.5 text-[12px] font-medium text-primary hover:underline"
          >
            {item.action.label}
          </button>
        )}
      </div>

      {/* close */}
      <button
        onClick={dismiss}
        className="mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X size={14} />
      </button>

      {/* progress bar */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-full origin-left",
          progressColors[item.type]
        )}
        style={{
          animation: `shrink ${item.duration ?? 3000}ms linear forwards`,
        }}
      />
    </div>
  )
}

// ─── CustomToaster ────────────────────────────────────────────────────────
export function CustomToaster() {
  const [toasts, _] = useToastStore()

  const dismiss = useCallback((id: string) => {
    _toasts = _toasts.filter((t) => t.id !== id)
    notify()
  }, [])

  return createPortal(
    <div className="pointer-events-none fixed top-4 right-4 z-9999 flex w-[320px] flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem item={t} onDismiss={dismiss} />
        </div>
      ))}
    </div>,
    document.body
  )
}

function useToastStore(): [
  Toast[],
  React.Dispatch<React.SetStateAction<Toast[]>>,
] {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    _listeners.add(setToasts)
    return () => {
      _listeners.delete(setToasts)
    }
  }, [])

  return [toasts, setToasts]
}
