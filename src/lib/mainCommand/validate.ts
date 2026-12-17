import type { z } from 'zod'
import { errorLog } from '@/lib/log'

import type { ErrorType } from '@/lib/log'
import type { GetGithubDataRes } from '@/lib/github'

export function validateSchema<T>(safeParsed: z.ZodSafeParseResult<T>, type: 'log', errorType: ErrorType) {
  if (safeParsed.success) {
    return safeParsed.data
  }

  switch (type) {
    case 'log':
      errorLog(safeParsed.error.issues[0].message, errorType)
      return null
  }
}

export async function validateGithubFile(data: GetGithubDataRes, {
  notfoundErrorMessage,
  notfoundErrorType
}: {
  notfoundErrorMessage: string;
  notfoundErrorType: ErrorType
}) {
  const resultData = await data

  // Confirm config data format
  if (resultData.type !== 'file') {
    // Case network error
    if (resultData.type === 'network-error') {
      switch (resultData.code) {
        case 404:
          errorLog(notfoundErrorMessage, notfoundErrorType)
          return null

        default:
          errorLog(`${resultData.code} status code`, 'octokit-network-error')
          return null
      }
    }

    errorLog('Invalid config.json format', 'invalid-config-json')
    return null
  }

  return resultData
}
