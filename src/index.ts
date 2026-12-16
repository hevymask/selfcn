#!/usr/bin/env node

import { defineCommand, runMain } from 'citty'
import { setupCommand } from '@/command/setup/index'

import { runComponentId } from '@/command/main/componentId'
import { runConfigData } from '@/command/main/configData'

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
    const validatedComponentId = runComponentId(args.id)
    if (!validatedComponentId) return

    const validatedConfigData = await runConfigData(validatedComponentId)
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
