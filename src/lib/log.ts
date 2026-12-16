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

export function log(message: string | string[], type: 'Info' | 'Error') {
  let pcFormatter
  switch (type) {
    case 'Info':
      pcFormatter = pc.bgBlueBright
      break

    case 'Error':
      pcFormatter = pc.bgRedBright
      break
  }

  handleLog(` ${type} `, message, pcFormatter)
}

export type ErrorType = 'invalid-component-id' | 'invalid-config-json' | 'octokit-network'
export function errorLog(message: string, type: ErrorType) {
  let name
  switch (type) {
    case 'invalid-component-id':
      name = 'Invalid component id'
      break
    case 'invalid-config-json':
      name = 'Invalid config.json'
      break
    case 'octokit-network':
      name = 'Octokit network'
      break
  }

  log([name, `See https://selfcn.hevymask.dev/docs/error/${type}`, `Message: ${message}`], 'Error')
}
