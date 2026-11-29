import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StatusBadge } from '@/components/common'
import { formatDateTime } from '@/utils/formatDate'

function Detail({ label, children }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
      <div className="text-sm">{children}</div>
    </div>
  )
}

export default function ModuleViewDialog({ open, onOpenChange, module }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Module details</DialogTitle>
          <DialogDescription>Read-only view of this module.</DialogDescription>
        </DialogHeader>

        {module && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Detail label="Name">{module.name}</Detail>
            <Detail label="Code">
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{module.code}</code>
            </Detail>
            <Detail label="Status">
              <StatusBadge active={module.isActive} />
            </Detail>
            <div className="hidden sm:block" />
            <Detail label="Created">{formatDateTime(module.createdAt)}</Detail>
            <Detail label="Last updated">{formatDateTime(module.updatedAt)}</Detail>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}