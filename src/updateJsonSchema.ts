import fs from 'fs'
import path from 'path'
import z from 'zod'

import { log } from '@/lib/log'
import { configSchema } from '@/schema/config'

const jsonSchema = z.toJSONSchema(configSchema)
const jsonSchemaPath = path.resolve('./schema.json')

fs.writeFileSync(jsonSchemaPath, `${JSON.stringify(jsonSchema, null, 2)}\n`)
log('Update json schema successfully', 'Info')
