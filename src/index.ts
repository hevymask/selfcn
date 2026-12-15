import { defineCommand, runMain } from 'citty'
import z from 'zod'

import { log } from './lib/log.ts'
import { getGithubFile } from './lib/github.ts'
import { configSchema } from './schema/config.ts'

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
      (value) => value.split('/').filter(Boolean).length >= 4, {
      message: 'At least 4 valid segments are required.'
    })

    // Confirm id type
    const validatedComponentId = componentIdSchema.safeParse(args.id)
    if (!validatedComponentId.success) {
      log(['Invalid component ID', `Message: ${validatedComponentId.error.issues[0].message}`], 'error')
      return
    }

    // Get config.json
    const id = validatedComponentId.data.split('/').filter(Boolean)
    const configData = await getGithubFile({
      owner: id[0],
      repo: id[1],
      path: `${id.slice(2).join('/')}/config.json`
    })

    // Confirm config data
    if (configData.type !== 'file') {
      if (configData.type === 'notfound') {
        log(['Invalid component ID', 'Message: Notfound config.json'], 'error')
      }

      log(['Invalid config.json', 'Message: Invalid config.json format'], 'error')
      return
    }

    // Confirm config data type
    const validatedConfigData = configSchema.safeParse(JSON.parse(configData.content))
    if (!validatedConfigData.success) {
      log(['Invalid config.json.', `Message: ${validatedConfigData.error.issues[0].message}`], 'error')
      return
    }

    // Test
    console.log(validatedConfigData)
  },

  subCommands: {
    setup: defineCommand({
      meta: {
        name: 'setup',
        description: 'Setup selfcn'
      },

      run: async () => {

      }
    })
  }
}))

// Make a space
console.log()
