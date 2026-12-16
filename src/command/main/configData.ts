import { configSchema } from '@/schema/config'

import { errorLog } from '@/lib/log'
import { getGithubData } from '@/lib/github'
import { validateSchema } from '@/lib/validate'

export async function runConfigData(validatedComponentId: string) {
  // Get config.json
  const componentIdList = validatedComponentId.split('/').filter(Boolean)
  const configPath = componentIdList.slice(2).join('/')
  const configData = await getGithubData({
    owner: componentIdList[0],
    repo: componentIdList[1],
    path: configPath ?
      `${configPath}/config.json` :
      'config.json'
  })

  // Confirm config data format
  if (configData.type !== 'file') {
    if (configData.type === 'error') {
      switch (configData.code) {
        case 404:
          errorLog('Notfound config.json', 'invalid-config-json')
          return null

        default:
          errorLog(`${configData.code} status code`, 'octokit-network')
          return null
      }
    }

    errorLog('Invalid config.json format', 'invalid-config-json')
    return null
  }

  // Confirm whether config data can be converted to JSON
  let jsonParsedConfigData
  try {
    jsonParsedConfigData = JSON.parse(configData.content)
  } catch {
    errorLog("Can't parse to json", 'invalid-config-json')
    return null
  }

  // Confirm config data type
  return validateSchema(configSchema.safeParse(jsonParsedConfigData), 'log', 'invalid-config-json')
}
