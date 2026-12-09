import { Loader2 } from "lucide-react"

export default function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-ink/60">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
      {label && <p className="text-sm">{label}</p>}
    </div>
  )
}