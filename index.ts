import _ from 'lodash'
import { leetify } from './lib/leetify'
import { buildPassword } from './lib/build-password'

const raw: string[] = []

process.argv.slice(2).forEach((val, index) =>
{
	raw.push(val)
})

const pw = raw.map(s => buildPassword(s))

console.log(leetify(`Created ${pw.length} leetified password${pw.length > 1 ? 's' : ''}:`, { preserveSpaces: true }))
for (const p of pw) console.log(p)