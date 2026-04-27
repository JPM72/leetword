import { leetify } from './leetify'
import _ from 'lodash'

export interface BuildPasswordOptions
{
	appendNumber: boolean
	numberDigits: number
	substitutionProbability: number
}

const DEFAULT_OPTIONS: BuildPasswordOptions = {
	appendNumber: true,
	numberDigits: 3,
	substitutionProbability: 0.3,
}

export function buildPassword(input: string, options?: BuildPasswordOptions)
{
	const opts = _.defaults({}, options, DEFAULT_OPTIONS)
	const { appendNumber, numberDigits } = opts

	let pw = leetify(input)
	if (!appendNumber) return pw

	pw += _.sample(['_', '?', ':'])
	pw += _.times(numberDigits, () => _.random(0, 9)).join('')
	return pw
}
