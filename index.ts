import _ from 'lodash'
import { leetify } from './lib/leetify'
import { buildPassword } from './lib/build-password'
import { parseArgs } from "node:util"

const { values, positionals } = parseArgs({
	options: {
		preserveSpaces: { type: "boolean", short: "p", default: false },
		substitutionProbability: { type: "string", short: "s", default: "0.3" },
		count: { type: "string", short: "n" },
	},
	allowPositionals: true,
})

const options = buildPassword.options(values)
const { count } = options
const pw = _(positionals).map(s => _.times(count, () => buildPassword(s, options))).flatten().value()

console.log(
	leetify(`Created ${pw.length} leetified password${pw.length > 1 ? 's' : ''}:`, { preserveSpaces: true, substitutionProbability: 0.1 })
)
for (const p of pw) console.log(p)