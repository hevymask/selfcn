import { z } from 'zod'

export const configSchema = z.strictObject({
  // For json schema
  $schema: z.string().optional(),

  name: z.string().min(1),
  entry: z.string().min(1),
  path: z.string().min(1).optional(),
  runtime: z.array(z.string().min(1)).optional()
})
