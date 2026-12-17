#!/usr/bin/env node

import { defineCommand, runMain } from 'citty'

// Sub commands
import { setupCommand } from '@/lib/setupCommand/main'

// Main command functions
import { validateComponentId } from '@/lib/mainCommand/componentId'
import { getConfigData } from '@/lib/mainCommand/configData'

// Make a space
console.log()

runMain(defineCommand({
  meta: {
    name: 'selfcn',
    description: 'Self version of shadcn'
  },

  args: {
    id: {
      type: 'string',
      description: 'selfcn component ID',
      required: true
    }
  },

  run: async ({ args }) => {
    const componentId = validateComponentId(args.id)
    if (!componentId) return

    const configData = await getConfigData(componentId)
    if (!configData) return

    // Test
    console.log(configData)
  },

  subCommands: {
    setup: setupCommand
  }
}))

// Make a space
console.log()
