import { DICTIONARY } from '../constants/leet-dictionary'
import { isLetter } from './util'
import _ from 'lodash'

export interface LeetifyOptions
{
	preserveSpaces: boolean
	substitutionProbability: number
}

export const DEFAULT_OPTIONS: LeetifyOptions = {
	preserveSpaces: false,
	substitutionProbability: 0.3,
}

export function leetify(input: string, options?: Partial<LeetifyOptions>)
{
	const opts = _.defaults({}, options, DEFAULT_OPTIONS)
	const { preserveSpaces, substitutionProbability } = opts

	let output = preserveSpaces ? _.trim(input) : input.replaceAll(/\s/g, '')

	return output
		.split('')
		.map((s) =>
		{
			if (
				!isLetter(s)
				|| !substitutionProbability
				|| _.random(0, 1, true) >= substitutionProbability
			) return s
			const S = s.toUpperCase() as keyof typeof DICTIONARY
			return _.sample(DICTIONARY[S])!
		})
		.join('')
}
