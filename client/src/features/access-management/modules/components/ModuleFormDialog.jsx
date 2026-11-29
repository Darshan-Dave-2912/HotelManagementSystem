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
import { Switch } from '@/components/ui/switch'
import { LabeledField } from '@/components/common'
import { moduleSchema } from '../schemas/modules.schema'

function ModuleForm({ module, onSubmit, onCancel }) {
  const isEdit = Boolean(module)
  const [formError, setFormError] = useState('')

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      name: module?.name ?? '',
      code: module?.code ?? '',
      isActive: module?.isActive ?? true,
    },
  })

  const submit = handleSubmit(async (values) => {
    setFormError('')
    try {
      await onSubmit(values)
    } catch (error) {
      if (error.errors?.length) {
        error.errors.forEach(({ field, message }) => setError(field, { type: 'server', message }))
      } else {
        setFormError(error.message)
      }
    }
  })

  return (
    <form onSubmit={submit} className="space-y-4">
      <LabeledField label="Name" htmlFor="name" required error={errors.name?.message}>
        <Input id="name" placeholder="e.g. Room Booking" autoComplete="off" {...register('name')} />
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
          placeholder="e.g. BOOK"
          autoComplete="off"
          className="uppercase placeholder:normal-case"
          {...register('code')}
        />
      </LabeledField>

      <div className="flex items-center justify-between rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Active</p>
          <p className="text-xs text-muted-foreground">Inactive modules are not available for access</p>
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
          {isSubmitting ? 'Saving...' : isEdit ? 'Save changes' : 'Create module'}
        </Button>
      </DialogFooter>
    </form>
  )
}

export default function ModuleFormDialog({ open, onOpenChange, module, onSubmit }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{module ? 'Edit module' : 'Add module'}</DialogTitle>
          <DialogDescription>
            {module ? 'Update the module details.' : 'Create a new module for access management.'}
          </DialogDescription>
        </DialogHeader>
        <ModuleForm module={module} onSubmit={onSubmit} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}