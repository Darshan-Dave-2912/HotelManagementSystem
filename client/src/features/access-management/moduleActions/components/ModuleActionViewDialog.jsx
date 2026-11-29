import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StatusBadge } from '@/components/common'
import { formatDateTime } from '@/utils/formatDate'
import { getActionModule } from '../utils/getActionModule'

function Detail({ label, children }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
      <div className="text-sm">{children}</div>
    </div>
  )
}

export default function ModuleActionViewDialog({ open, onOpenChange, moduleAction }) {
  const module = getActionModule(moduleAction)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Module action details</DialogTitle>
          <DialogDescription>Read-only view of this module action.</DialogDescription>
        </DialogHeader>

        {moduleAction && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Detail label="Module">
              {module ? (
                <>
                  {module.name}{' '}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{module.code}</code>
                </>
              ) : (
                '-'
              )}
            </Detail>
            <Detail label="Status">
              <StatusBadge active={moduleAction.isActive} />
            </Detail>
            <Detail label="Action name">{moduleAction.name}</Detail>
            <Detail label="Code">
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{moduleAction.code}</code>
            </Detail>
            <Detail label="Created">{formatDateTime(moduleAction.createdAt)}</Detail>
            <Detail label="Last updated">{formatDateTime(moduleAction.updatedAt)}</Detail>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}