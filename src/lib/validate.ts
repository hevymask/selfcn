import type { z } from 'zod'
import { errorLog, type ErrorType } from './log.ts'

export function validateSchema<T>(safeParsed: z.ZodSafeParseResult<T>, type: 'log', errorType: ErrorType) {
  if (safeParsed.success) {
    return safeParsed.data
  }

  switch (type) {
    case 'log':
      errorLog(safeParsed.error.issues[0].message, errorType)
      return
  }
}
