import pc from 'picocolors'
import type { Formatter } from 'picocolors/types.d.ts'

function handleLog(pcFormatter: Formatter, title: string, letter: string | string[]) {
  if (Array.isArray(letter)) {
    console.log(`${pcFormatter(title)} ${letter[0]}`)

    const secoundLetter = letter.slice(1)
    for (let i = 0; i < secoundLetter.length; i++) {
      console.log(`${' '.repeat(title.split('').length)} ${secoundLetter[i]}`)
    }

    // Make a space
    console.log()
  } else {
    console.log(`${pcFormatter(title)} ${letter}`)
  }
}

export function log(letter: string | string[], type: 'info' | 'error') {
  switch (type) {
    case 'info':
      handleLog(pc.bgBlueBright, ' Info ', letter)
      break

    case 'error':
      handleLog(pc.bgRedBright, ' Error ', letter)
      break
  }
}
