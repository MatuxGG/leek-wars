import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { OBTENTION_MAPS, RESOURCE_OBTENTION } from './resource-obtention'

const LANG_DIR = path.resolve(__dirname, '../lang')
const LANGS = fs.readdirSync(LANG_DIR).filter(l => fs.existsSync(path.join(LANG_DIR, l, 'main.json')))
const read = (lang: string, file: string) => JSON.parse(fs.readFileSync(path.join(LANG_DIR, lang, file), 'utf8'))

describe('resource obtention', () => {
	it('only lists resources that exist', () => {
		const resources = read('fr', 'resource.json')
		const unknown = Object.keys(RESOURCE_OBTENTION).filter(r => !(r in resources))
		expect(unknown).toEqual([])
	})

	it('has every label it displays, in every language', () => {
		const keys = new Set([
			'obtention', 'obtention_fights', 'obtention_context', 'obtention_maps', 'obtention_season',
			'obtention_all', 'obtention_all_but_boss', 'obtention_boss', 'obtention_per_kill',
			'fight_solo', 'farmer', 'team', 'battle_royale', 'arena', 'garden', 'tournament',
			...OBTENTION_MAPS.map(m => 'map_' + m),
		])
		for (const o of Object.values(RESOURCE_OBTENTION)) {
			if (o.season) keys.add('season_name_' + o.season)
		}
		expect(LANGS.length).toBe(17)
		for (const lang of LANGS) {
			const main = read(lang, 'main.json')
			const missing = [...keys].filter(k => typeof main[k] !== 'string' || !main[k])
			expect(missing, lang).toEqual([])
		}
	})
})
