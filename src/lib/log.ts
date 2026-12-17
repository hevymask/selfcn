import pc from 'picocolors'
import type { Formatter } from 'picocolors/types'

function handleLog(headline: string, message: string | string[], pcFormatter: Formatter, ) {
  if (Array.isArray(message)) {
    console.log(`${pcFormatter(headline)} ${message[0]}`)

    const withoutFirstMessage = message.slice(1)
    for (let i = 0; i < withoutFirstMessage.length; i++) {
      console.log(`${' '.repeat(headline.split('').length)} ${withoutFirstMessage[i]}`)
    }

    // Make a space
    console.log()
  } else {
    console.log(`${pcFormatter(headline)} ${message}`)
  }
}

const logType = {
  Info: pc.bgBlueBright,
  Error: pc.bgRedBright
} as const

type LogType = keyof typeof logType
export function log(message: string | string[], type: LogType) {
  const pcFormatter = logType[type]
  handleLog(` ${type} `, message, pcFormatter)
}

const errorType = {
  'invalid-component-id': 'Invalid component id',
  'invalid-config-json': 'Invalid config.json',
  'octokit-network-error': 'Octokit network error',
} as const

export type ErrorType = keyof typeof errorType
export function errorLog(message: string, type: ErrorType) {
  const logMessage = errorType[type]

  log(
    [logMessage, `See https://selfcn.workers.dev/docs/error/${type}`, `Message: ${message}`],
    'Error'
  )
}
