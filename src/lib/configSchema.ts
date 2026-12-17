import { z } from 'zod'
import isValidFilename from 'valid-filename'

export const configDataSchema = z.strictObject({
  // For json schema
  $schema: z.url().optional(),

  name: z.string().refine(isValidFilename, {
    message: 'Invalid value for the file system'
  }),

  entry: z.string().refine(isValidFilename, {
    message: 'Invalid value for the file system'
  }),

  path: z.string().refine(isValidFilename, {
    message: 'Invalid value for the file system'
  }).optional(),

  runtime: z.array(z.string().min(1), {
    message: 'Invalid value for the file system'
  }).optional()
})
