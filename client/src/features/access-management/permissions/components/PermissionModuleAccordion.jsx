import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { RoundCheckbox } from './RoundCheckbox'

function PermissionModuleRow({ module, open, onToggle, selection, editable }) {
  const { selected, total } = selection.getModuleStats(module.moduleId)
  const actions = module.actions ?? []
  const panelId = `permission-module-${module.moduleId}`
  const canEditModule = editable && total > 0

  return (
    <div className={cn(!module.isActive && 'bg-muted/40')}>
      <div className="flex items-center gap-2 px-3 py-1.5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <ChevronDown
            className={cn(
              'size-4 shrink-0 text-muted-foreground transition-transform',
              open ? 'rotate-0' : '-rotate-90',
            )}
          />
          <span
            className={cn(
              'truncate text-sm font-medium',
              !module.isActive && 'text-muted-foreground',
            )}
          >
            {module.name}
          </span>
          {!module.isActive && <span className="text-xs text-muted-foreground">(Inactive)</span>}
        </button>

        <span className="rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">
          {selected}/{total}
        </span>

        {editable && (
          <div className="flex items-center">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs"
              disabled={!canEditModule || selected === total}
              onClick={() => selection.selectAllInModule(module.moduleId)}
            >
              Select all
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs"
              disabled={!canEditModule || selected === 0}
              onClick={() => selection.clearAllInModule(module.moduleId)}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {open && (
        <div
          id={panelId}
          className="grid gap-x-4 gap-y-0.5 border-t bg-muted/20 px-3 py-2 sm:grid-cols-2"
        >
          {actions.length === 0 ? (
            <p className="text-xs text-muted-foreground sm:col-span-2">
              No actions in this module
            </p>
          ) : (
            actions.map((action) => {
              const selectable = selection.isSelectable(module, action)
              const checked = selectable
                ? selection.isSelected(action.moduleActionId)
                : Boolean(action.granted)
              const disabled = !editable || !selectable

              return (
                <label
                  key={action.moduleActionId}
                  className={cn(
                    'flex items-center gap-2 py-1 text-sm',
                    disabled ? 'cursor-not-allowed text-muted-foreground' : 'cursor-pointer',
                  )}
                >
                  <RoundCheckbox
                    checked={checked}
                    disabled={disabled}
                    onChange={() => selection.toggleAction(action.moduleActionId)}
                  />
                  <span className="truncate">{action.name}</span>
                  {!selectable && <span className="text-xs">(Inactive)</span>}
                </label>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}

export function PermissionModuleAccordion({ modules, selection, editable }) {
  // Default me sab collapsed; multiple modules ek saath open reh sakte hain
  const [expanded, setExpanded] = useState(() => new Set())

  const toggle = (moduleId) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      const key = String(moduleId)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <div className="divide-y rounded-md border">
      {modules.map((module) => (
        <PermissionModuleRow
          key={module.moduleId}
          module={module}
          open={expanded.has(String(module.moduleId))}
          onToggle={() => toggle(module.moduleId)}
          selection={selection}
          editable={editable}
        />
      ))}
    </div>
  )
}