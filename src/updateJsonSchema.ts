import fs from 'fs'
import path from 'path'
import z from 'zod'

import { configDataSchema } from '@/lib/configSchema'
import { log } from '@/lib/log'

const configDataJson = z.toJSONSchema(configDataSchema)
const configDataJsonPath = path.resolve('./schema.json')

fs.writeFileSync(configDataJsonPath, `${JSON.stringify(configDataJson, null, 2)}\n`)
log('Update json schema successfully', 'Info')
