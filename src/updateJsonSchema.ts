import z from 'zod'
import fs from 'fs'
import path from 'node:path'

import { log } from './lib/log.ts'
import { configSchema } from './schema/config.ts'

const jsonSchema = z.toJSONSchema(configSchema)
const jsonSchemaPath = path.resolve('./schema.json')

fs.writeFileSync(jsonSchemaPath, `${JSON.stringify(jsonSchema, null, 2)}\n`)
log('Update json schema successfully', 'Info')
