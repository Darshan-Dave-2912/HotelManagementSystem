import { z } from 'zod'

const name = z
  .string()
  .trim()
  .min(1, 'Module name is required')
  .max(30, 'Module name cannot exceed 30 characters')

const code = z
  .string()
  .trim()
  .min(1, 'Module code is required')
  .max(6, 'Module code cannot exceed 6 characters')
  .regex(/^[A-Za-z0-9_]+$/, 'Only letters, numbers and underscores are allowed')

// Create aur update ke fields same hain, isliye ek hi schema
export const moduleSchema = z.object({
  name,
  code,
  isActive: z.boolean(),
})