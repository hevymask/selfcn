import { configDataSchema } from '@/lib/configSchema'

import { getGithubData } from '@/lib/github'
import { errorLog } from '@/lib/log'
import { validateSchema } from '@/lib/mainCommand/validate'

export async function getConfigData(componentId: string) {
  // Get config.json
  const componentIdList = componentId.split('/').filter(Boolean)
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
    if (configData.type === 'network-error') {
      switch (configData.code) {
        case 404:
          errorLog('Notfound config.json', 'invalid-config-json')
          return null

        default:
          errorLog(`${configData.code} status code`, 'octokit-network-error')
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
  return validateSchema(configDataSchema.safeParse(jsonParsedConfigData), 'log', 'invalid-config-json')
}
