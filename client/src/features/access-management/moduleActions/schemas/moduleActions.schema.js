import { z } from 'zod'

const moduleId = z.string().min(1, 'Please select a module')

// Backend rule: letters, numbers aur underscore (space allowed nahi)
const name = z
  .string()
  .trim()
  .min(1, 'Action name is required')
  .max(30, 'Action name cannot exceed 30 characters')
  .regex(/^[A-Za-z0-9_]+$/, 'Only letters, numbers and underscores are allowed')

const code = z
  .string()
  .trim()
  .min(1, 'Action code is required')
  .max(6, 'Action code cannot exceed 6 characters')
  .regex(/^[A-Za-z0-9_]+$/, 'Only letters, numbers and underscores are allowed')

// Create aur edit dono ke liye ek hi schema. Edit mein moduleId form ke default se aata hai
// aur submit se pehle payload se hata diya jayega (backend PATCH mein moduleId reject karta hai)
export const moduleActionSchema = z.object({
  moduleId,
  name,
  code,
  isActive: z.boolean(),
})
