export const TypeChart: import('../../../sim/dex-data').ModdedTypeDataTable = {
	bug: {
		inherit: true,
		num: 7,
	},
	dark: {
		inherit: true,
		num: 27,
	},
	dragon: {
		inherit: true,
		num: 26,
	},
	electric: {
		inherit: true,
		num: 23,
	},
	fire: {
		inherit: true,
		num: 20,
		damageTaken: {
			Bug: 2,
			Fire: 2,
			Grass: 2,
			Ground: 1,
			Ice: 2,
			Rock: 1,
			Steel: 2,
			Water: 1,
		},
	},
	ghost: {
		inherit: true,
		num: 8,
	},
	grass: {
		inherit: true,
		num: 22,
	},
	ice: {
		inherit: true,
		num: 25,
		damageTaken: {
			Fighting: 1,
			Fire: 1,
			Ice: 2,
			Rock: 1,
			Steel: 1,
		},
	},
	psychic: {
		inherit: true,
		num: 24,
	},
	steel: {
		inherit: true,
		num: 9,
		damageTaken: {
			sandstorm: 3,
			Bug: 2,
			Dark: 2,
			Dragon: 2,
			Fairy: 2,
			Fighting: 1,
			Fire: 1,
			Flying: 2,
			Ghost: 2,
			Grass: 2,
			Ground: 1,
			Ice: 2,
			Normal: 2,
			Poison: 3,
			Psychic: 2,
			Rock: 2,
			Steel: 2,
		},
	},
	water: {
		inherit: true,
		num: 21,
	},
};
