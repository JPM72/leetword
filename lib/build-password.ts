import { leetify, DEFAULT_OPTIONS as DEFAULT_LEETIFY_OPTIONS, type LeetifyOptions } from './leetify'
import _ from 'lodash'

export interface BuildPasswordOptions extends LeetifyOptions
{
	appendNumber: boolean
	numberDigits: number
	count: number
}

const DEFAULT_OPTIONS: BuildPasswordOptions = {
	...DEFAULT_LEETIFY_OPTIONS,
	appendNumber: true,
	numberDigits: 3,
	count: 1,
}

export interface BuildPasswordFunc
{
	(input: string, options?: BuildPasswordOptions): string
	options: (values: Partial<Record<keyof BuildPasswordOptions, any>>) => BuildPasswordOptions
}

const optionTransformers = {
	count: c => _.defaultTo(_.toInteger(c), 1),
	substitutionProbability: s => _.defaultTo(_.toNumber(s), 0.3),
}
const getOptions = (values: Partial<Record<keyof BuildPasswordOptions, any>>) =>
{
	const options = _.defaults({}, values, DEFAULT_LEETIFY_OPTIONS, DEFAULT_OPTIONS)
	return {
		...options,
		..._(options).pickBy((v, k) => _.has(optionTransformers, k))
			.mapValues((v, k) => optionTransformers[k](v))
			.value()
	} as BuildPasswordOptions
}

const buildPassword: BuildPasswordFunc = (input: string, options?: BuildPasswordOptions) =>
{
	const opts = _.defaults({}, options, DEFAULT_LEETIFY_OPTIONS, DEFAULT_OPTIONS)
	const { appendNumber, numberDigits } = opts

	let pw = leetify(input, options)
	if (!appendNumber) return pw

	pw += _.sample(['_', '?', ':'])
	pw += _.times(numberDigits, () => _.random(0, 9)).join('')
	return pw
}
buildPassword.options = getOptions
export { buildPassword }