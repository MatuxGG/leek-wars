/**
 * Where each resource can be obtained, as documented by the encyclopedia page
 * "Ressources" (table "Où trouver chaque ressource", read on 2026-12-03).
 *
 * The game data does not carry this information, so it is copied here. Keys are the
 * resource image names (itemImageName). A resource missing from this table shows no
 * obtention at all: nothing is guessed. Special resources (turret, scarab, firefly…)
 * are not listed, their description already says how to get them.
 */

type ObtentionFight = 'solo' | 'farmer' | 'team' | 'battle_royale' | 'boss' | 'arena'
type ObtentionContext = 'garden' | 'tournament'
type ObtentionMap = 'factory' | 'desert' | 'forest' | 'glacier' | 'beach' | 'temple' | 'teien' | 'castle' | 'cemetery'
type ObtentionSeason = 'solstice' | 'heatwave' | 'halloween' | 'christmas'

interface ResourceObtention {
	fights: 'all' | 'all_but_boss' | ObtentionFight[]
	contexts: 'all' | ObtentionContext[]
	maps: 'all' | ObtentionMap[]
	/** One chance per leek killed, instead of one per fight. */
	perKill?: boolean
	season?: ObtentionSeason
}

const OBTENTION_MAPS: ObtentionMap[] = ['factory', 'desert', 'forest', 'glacier', 'beach', 'temple', 'teien', 'castle', 'cemetery']

// Maps of the ordinary fights, every one but the boss ones.
const FIGHT_MAPS: ObtentionMap[] = ['factory', 'desert', 'forest', 'glacier', 'beach', 'temple']

const garden = (map: ObtentionMap): ResourceObtention => ({ fights: 'all_but_boss', contexts: ['garden'], maps: [map] })
const temple = (fights: ResourceObtention['fights']): ResourceObtention => ({ fights, contexts: ['tournament'], maps: ['temple'] })
const boss = (maps: ObtentionMap[]): ResourceObtention => ({ fights: ['boss'], contexts: ['garden'], maps })
const seasonal = (fight: ObtentionFight, season: ObtentionSeason): ResourceObtention => ({ fights: [fight], contexts: 'all', maps: 'all', season })
const everywhere: ResourceObtention = { fights: 'all', contexts: 'all', maps: 'all' }

const RESOURCE_OBTENTION: { [resource: string]: ResourceObtention } = {
	// Habs boxes: every fight
	box_10k_habs: everywhere,
	box_100k_habs: everywhere,
	box_1m_habs: everywhere,
	// Factory
	nut: garden('factory'),
	metal_plate: garden('factory'),
	wrench: garden('factory'),
	site_cone: garden('factory'),
	copper: garden('factory'),
	// Desert
	rock: garden('desert'),
	sand: garden('desert'),
	skull: garden('desert'),
	rose_of_sands: garden('desert'),
	raw_ruby: garden('desert'),
	// Forest
	branch: garden('forest'),
	leaf: garden('forest'),
	flower: garden('forest'),
	mushroom: garden('forest'),
	acorn: garden('forest'),
	// Glacier
	ice_cube: garden('glacier'),
	carrot: garden('glacier'),
	pine_ball: garden('glacier'),
	snowflake: garden('glacier'),
	obsidian: garden('glacier'),
	// Beach
	pebble: garden('beach'),
	sea_water: garden('beach'),
	salt: garden('beach'),
	coconut: garden('beach'),
	shell: garden('beach'),
	// Temple, in tournaments
	brick: temple('all_but_boss'),
	ivy: temple('all_but_boss'),
	statuette: temple('all_but_boss'),
	aragonite: temple('all_but_boss'),
	gold_nugget: temple('all_but_boss'),
	topaze: temple(['farmer']),
	cornaline: temple(['team']),
	amazonite: temple(['solo']),
	// Any context
	aquamarine: { fights: ['battle_royale'], contexts: 'all', maps: FIGHT_MAPS },
	leek_juice: { fights: 'all_but_boss', contexts: 'all', maps: FIGHT_MAPS, perKill: true },
	leek_leaf: { fights: 'all_but_boss', contexts: 'all', maps: FIGHT_MAPS, perKill: true },
	// Bosses
	eggplant_flesh: boss(['teien']),
	broken_katana: boss(['teien']),
	inro: boss(['teien']),
	sliced_fennel: boss(['castle']),
	eternal_fire: boss(['castle']),
	graal_fragment: boss(['castle']),
	pumpkin_seeds: boss(['cemetery']),
	lantern: boss(['cemetery']),
	feather: boss(['cemetery']),
	silver_nugget: boss(['teien', 'castle', 'cemetery']),
	// Seasons
	sun_shard: seasonal('arena', 'solstice'),
	sun_core: seasonal('arena', 'solstice'),
	golden_sand: seasonal('solo', 'heatwave'),
	sea_amber: seasonal('solo', 'heatwave'),
	spider_web: seasonal('boss', 'halloween'),
	wandering_soul: seasonal('boss', 'halloween'),
	frosted_holly: seasonal('team', 'christmas'),
	tree_star: seasonal('team', 'christmas'),
}

export { RESOURCE_OBTENTION, OBTENTION_MAPS }
export type { ResourceObtention, ObtentionFight, ObtentionContext, ObtentionMap, ObtentionSeason }
