export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
	summerbackdoor: {
		name: "Summer Backdoor",
		spritenum: 751,
		shortDesc: "If held by a Cirno, this item changes its forme to Tanned.",
		onTakeItem(item, pokemon, source) {
			return source.baseSpecies.baseSpecies !== 'Cirno';
		},
		itemUser: ["Cirno-Tanned"],
	},
	jeweledpagoda: {
		name: "Jeweled Pagoda",
		spritenum: 92,
		shortDesc: "Nazrin, Shou Toramaru: Fairy moves have 1.5x power.",
		onBasePowerPriority: 15,
		onBasePower(basePower, source, target, move) {
			if (source.baseSpecies.baseSpecies === 'Nazrin' || source.baseSpecies.baseSpecies === 'Shou Toramaru') {
				if (move?.type === 'Fairy') {
					return this.chainModify(1.5);
				}
			}
		},
		fling: {
			basePower: 50,
		},
		itemUser: ["Nazrin", "Shou Toramaru"],
	},

	// vanilla
	boosterenergy: {
		inherit: true,
		onUpdate(pokemon) {
			if (!this.effectState.started || pokemon.transformed) return;

			if (pokemon.hasAbility('protosynthesis') && !this.field.isWeather('sunnyday') && pokemon.useItem()) {
				pokemon.addVolatile('protosynthesis');
			}
			if (pokemon.hasAbility('quarkdrive') && !this.field.isTerrain('electricterrain') && pokemon.useItem()) {
				pokemon.addVolatile('quarkdrive');
			}
			if (pokemon.hasAbility('cactusdrive') && !this.field.isTerrain('grassyterrain') && pokemon.useItem()) {
				pokemon.addVolatile('cactusdrive');
			}
		},
	},
	dracoplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	dreadplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	earthplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	fistplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	flameplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	icicleplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	insectplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	ironplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	meadowplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	mindplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	pixieplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	skyplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	splashplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	spookyplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	stoneplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	toxicplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	zapplate: {
		inherit: true,
		onTakeItem(item, pokemon, source) {
			if ((source?.baseSpecies.num === -38) || pokemon.baseSpecies.num === -38) {
				return false;
			}
			return true;
		},
	},
	waterstone: {
		inherit: true,
		onStart(pokemon) {
			if (pokemon.baseSpecies.name === "Hecatia-Otherworld") {
				pokemon.formeChange("Hecatia-Earth", this.effect, true);
				this.add('-ability', pokemon, "Natural Cure", '[from] item: Water Stone');
				pokemon.set.ability = "Natural Cure";
				pokemon.eatItem();
			}
		},
		shortDesc: "If held by Hecatia-Otherworld, consumed on entry and transforms into Hecatia-Earth",
	},
	moonstone: {
		inherit: true,
		onStart(pokemon) {
			if (pokemon.baseSpecies.name === "Hecatia-Otherworld") {
				pokemon.formeChange("Hecatia-Moon", this.effect, true);
				this.add('-ability', pokemon, "Dazzling", '[from] item: Moon Stone');
				pokemon.set.ability = "Dazzling";
				pokemon.eatItem();
			}
		},
		shortDesc: "If held by Hecatia-Otherworld, consumed on entry and transforms into Hecatia-Moon",
	},
	maskofhope: {
		name: "Mask of Hope",
		spritenum: 760,
		onDisableMove(pokemon) {
			if (pokemon.lastMove && pokemon.lastMove.id !== 'struggle') pokemon.disableMove(pokemon.lastMove.id);
		},
		shortDesc: "Holder can't use the same move twice in a row, allows Libero to activate repeatedly.",
		fling: {
			basePower: 30,
			volatileStatus: 'torment',
		},
	},
};
