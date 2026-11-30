import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function RoundCheckbox({ checked, onChange, disabled = false, className, ...props }) {
  return (
    <span className={cn('relative inline-flex size-4 shrink-0', className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="peer size-4 cursor-pointer appearance-none rounded-full border border-input bg-background transition-colors checked:border-primary checked:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      />
      <Check
        strokeWidth={3}
        className="pointer-events-none absolute inset-0 m-auto size-2.5 text-primary-foreground opacity-0 peer-checked:opacity-100"
      />
    </span>
  )
}