/**
 * Types were different on Gen 1.
 * We had no steel nor dark types and there were a couple of important differences:
 * Bug and Poison were weak to eachother
 * Ice was neutral to fire
 * Psychic was immune to ghost
 */

export const TypeChart: import('../../../sim/dex-data').ModdedTypeDataTable = {
	bird: {
		inherit: true,
		isNonstandard: 'Unobtainable',
	},
	bug: {
		num: 7,
		damageTaken: {
			Fighting: 2,
			Fire: 1,
			Flying: 1,
			Grass: 2,
			Ground: 2,
			Poison: 1,
			Rock: 1,
		},
	},
	fire: {
		num: 20,
		damageTaken: {
			Bug: 2,
			Fire: 2,
			Grass: 2,
			Ground: 1,
			Rock: 1,
			Water: 1,
		},
	},
	ghost: {
		num: 8,
		damageTaken: {
			Bug: 2,
			Fighting: 3,
			Ghost: 1,
			Normal: 3,
			Poison: 2,
		},
	},
	ice: {
		num: 25,
		damageTaken: {
			Fighting: 1,
			Fire: 1,
			Ice: 2,
			Rock: 1,
			Steel: 1,
		},
	},
	poison: {
		num: 3,
		damageTaken: {
			psn: 3,
			tox: 3,
			Bug: 1,
			Fighting: 2,
			Grass: 2,
			Ground: 1,
			Poison: 2,
			Psychic: 1,
		},
	},
	psychic: {
		num: 24,
		damageTaken: {
			Bug: 1,
			Fighting: 2,
			Ghost: 3,
			Psychic: 2,
		},
	},
	dark: {
		inherit: true,
		isNonstandard: 'Future',
	},
	steel: {
		inherit: true,
		isNonstandard: 'Future',
	},
};
