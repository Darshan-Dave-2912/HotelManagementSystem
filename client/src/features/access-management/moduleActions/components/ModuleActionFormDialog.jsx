import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { LabeledField } from '@/components/common'
import { moduleActionSchema } from '../schemas/moduleActions.schema'
import { getActionModule } from '../utils/getActionModule'

function ModuleActionForm({
  moduleAction,
  modules,
  modulesLoading,
  modulesError,
  onRetryModules,
  onSubmit,
  onCancel,
}) {
  const isEdit = Boolean(moduleAction)
  const [formError, setFormError] = useState('')

  const activeModules = modules.filter((module) => module.isActive)
  const currentModule = getActionModule(moduleAction)

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(moduleActionSchema),
    defaultValues: {
      moduleId: moduleAction?.moduleId != null ? String(moduleAction.moduleId) : '',
      name: moduleAction?.name ?? '',
      code: moduleAction?.code ?? '',
      isActive: moduleAction?.isActive ?? true,
    },
  })

  const submit = handleSubmit(async (values) => {
    setFormError('')

    // Backend PATCH mein moduleId reject karta hai, isliye edit mein bhejna nahi hai
    const payload = isEdit
      ? { name: values.name, code: values.code, isActive: values.isActive }
      : { ...values, moduleId: Number(values.moduleId) }

    try {
      await onSubmit(payload)
    } catch (error) {
      if (error.errors?.length) {
        error.errors.forEach(({ field, message }) => setError(field, { type: 'server', message }))
      } else if (error.status === 409) {
        setError('code', { type: 'server', message: error.message })
      } else {
        setFormError(error.message)
      }
    }
  })

  const moduleSelectPlaceholder = modulesLoading
    ? 'Loading modules...'
    : activeModules.length === 0
      ? 'No active modules available'
      : 'Select a module'

  return (
    <form onSubmit={submit} className="space-y-4">
      {isEdit ? (
        <LabeledField
          label="Module"
          htmlFor="module"
          hint="Module cannot be changed after the action is created"
        >
          <Input
            id="module"
            value={currentModule ? `${currentModule.name} (${currentModule.code})` : ''}
            disabled
            readOnly
          />
        </LabeledField>
      ) : (
        <LabeledField label="Module" htmlFor="moduleId" required error={errors.moduleId?.message}>
          <Controller
            name="moduleId"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={modulesLoading || modulesError || activeModules.length === 0}
              >
                <SelectTrigger id="moduleId" className="w-full">
                  <SelectValue placeholder={moduleSelectPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {activeModules.map((module) => (
                    <SelectItem key={module.id} value={String(module.id)}>
                      {module.name} ({module.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {modulesError && (
            <div className="mt-1 flex items-center gap-2 text-sm text-destructive">
              <span>Could not load modules.</span>
              <Button type="button" variant="link" className="h-auto p-0" onClick={onRetryModules}>
                Retry
              </Button>
            </div>
          )}
        </LabeledField>
      )}

      <LabeledField
        label="Action name"
        htmlFor="name"
        required
        hint="Letters, numbers and underscores only (no spaces)"
        error={errors.name?.message}
      >
        <Input id="name" placeholder="e.g. CREATE" autoComplete="off" {...register('name')} />
      </LabeledField>

      <LabeledField
        label="Code"
        htmlFor="code"
        required
        hint="Up to 6 characters: letters, numbers and underscores. Saved in uppercase"
        error={errors.code?.message}
      >
        <Input
          id="code"
          placeholder="e.g. CREATE"
          autoComplete="off"
          className="uppercase placeholder:normal-case"
          {...register('code')}
        />
      </LabeledField>

      <div className="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Active</p>
          <p className="text-xs text-muted-foreground">
            Inactive actions are not available for permissions
          </p>
        </div>
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <Switch checked={field.value} onCheckedChange={field.onChange} aria-label="Active" />
          )}
        />
      </div>

      {formError && <p className="text-sm text-destructive">{formError}</p>}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" variant={isEdit ? 'success' : 'default'} disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : isEdit ? 'Save changes' : 'Create action'}
        </Button>
      </DialogFooter>
    </form>
  )
}

export default function ModuleActionFormDialog({
  open,
  onOpenChange,
  moduleAction,
  onSubmit,
  modules,
  modulesLoading,
  modulesError,
  onRetryModules,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{moduleAction ? 'Edit module action' : 'Add module action'}</DialogTitle>
          <DialogDescription>
            {moduleAction
              ? 'Update the action details.'
              : 'Create a new action under a module.'}
          </DialogDescription>
        </DialogHeader>
        <ModuleActionForm
          moduleAction={moduleAction}
          modules={modules}
          modulesLoading={modulesLoading}
          modulesError={modulesError}
          onRetryModules={onRetryModules}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}