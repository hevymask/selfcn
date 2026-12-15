import { z } from 'zod'

export const configSchema = z.object({
  name: z.string(),

  engine: z.object({
    node: z.union([
      z.boolean(),
      z.string()
    ])
  }),

  require: z.array(z.string())
})

export const configJsonSchema = z.toJSONSchema(configSchema)
