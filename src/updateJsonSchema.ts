import fs from 'fs'
import path from 'node:path'
import { z } from 'zod'

import { configSchema } from './schema/config.ts'
import { log } from './lib/log.ts'

const jsonSchemaPath = path.resolve('./schema.json')
const jsonSchema = z.toJSONSchema(configSchema)

fs.writeFileSync(jsonSchemaPath, `${JSON.stringify(jsonSchema, null, 2)}\n`)
log('Update json schema successfully', 'info')
