import z from 'zod'
import { validateSchema } from '@/lib/validate'

export function runComponentId(componentId: string) {
  const componentIdSchema = z.string().refine(
    (value) => {
      const segments = value.split('/')
      return (
        segments.length >= 2 && segments.every((segment) => segment.length > 0
      ))
    }, {

    message: 'At least 2 valid segments are required.'
  })

  // Confirm id type
  return validateSchema(componentIdSchema.safeParse(componentId), 'log', 'invalid-component-id')
}
