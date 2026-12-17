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
    const componentId = runComponentId(args.id)
    if (!componentId) return

    const configData = await runConfigData(componentId)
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
