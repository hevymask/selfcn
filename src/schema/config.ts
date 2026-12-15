import { z } from 'zod'

export const configSchema = z.strictObject({
  // For json schema
  $schema: z.string().optional(),

  name: z.string(),
  entry: z.string(),
  path: z.string().optional(),
  runtime: z.array(z.string())
})
