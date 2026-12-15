import { z } from 'zod'

export const configSchema = z.object({
  name: z.string(),
  entry: z.string(),
  path: z.string().optional(),
  runtime: z.array(z.enum(['TypeScript']))
})
