#!/usr/bin/env node

import z from 'zod'
import { defineCommand, runMain } from 'citty'

import { errorLog } from './lib/log.ts'
import { getGithubData } from './lib/github.ts'
import { validateSchema } from './lib/validate.ts'

import { configSchema } from './schema/config.ts'
import { setupCommand } from './command/setup.ts'

// Make a space
console.log()

runMain(defineCommand({
  meta: {
    name: 'selfcn',
    description: 'Self version shadcn'
  },

  args: {
    id: {
      type: 'string',
      description: 'selfcn component ID',
      required: true
    }
  },

  run: async ({ args }) => {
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
    const validatedComponentId = validateSchema(componentIdSchema.safeParse(args.id), 'log', 'invalid-component-id')
    if (!validatedComponentId) return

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
            return

          default:
            errorLog(`${configData.code} network error`, 'network')
            return
        }
      }

      errorLog('Invalid config.json format', 'invalid-config-json')
      return
    }

    // Confirm whether config data can be converted to JSON
    let jsonParsedConfigData
    try {
      jsonParsedConfigData = JSON.parse(configData.content)
    } catch {
      errorLog("Can't parse to json", 'invalid-config-json')
      return
    }

    // Confirm config data type
    const validatedConfigData = validateSchema(configSchema.safeParse(jsonParsedConfigData), 'log', 'invalid-config-json')
    if (!validatedConfigData) return

    // Test
    console.log(validatedConfigData)
  },

  subCommands: {
    setup: setupCommand
  }
}))

// Make a space
console.log()
