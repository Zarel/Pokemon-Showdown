export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	angershell: {
		inherit: true,
		onDamage(damage, target, source, effect) {
			this.effectState.checkedAngerShell = !(effect.effectType === "Move" && !effect.multihit);
		},
	},
	auraguard: {
		inherit: true,
		isNonstandard: null,
	},
	berserk: {
		inherit: true,
		onDamage(damage, target, source, effect) {
			this.effectState.checkedBerserk = !(effect.effectType === "Move" && !effect.multihit);
		},
	},
	dragonize: {
		inherit: true,
		isNonstandard: null,
	},
	eelevate: {
		inherit: true,
		isNonstandard: null,
	},
	emergencyexit: {
		inherit: true,
		onEmergencyExit(originalHp, target) {
			if (!target.hp || target.hp > target.maxhp / 2 || originalHp <= target.maxhp / 2) return;
			if (!this.canSwitch(target.side) || target.forceSwitchFlag || target.switchFlag) return;
			target.switchFlag = true;
			this.add('-activate', target, 'ability: Emergency Exit');
		},
	},
	firemane: {
		inherit: true,
		isNonstandard: null,
	},
	flashfire: {
		inherit: true,
		onEnd(pokemon) {
			if (!pokemon.species.isMega) {
				pokemon.removeVolatile('flashfire');
			}
		},
		condition: {
			onModifyAtk(atk, attacker, defender, move) {
				if (move.type === 'Fire' && (attacker.hasAbility('flashfire') || attacker.species.isMega)) {
					this.debug('Flash Fire boost');
					return this.chainModify(1.5);
				}
			},
			onModifySpA(atk, attacker, defender, move) {
				if (move.type === 'Fire' && (attacker.hasAbility('flashfire') || attacker.species.isMega)) {
					this.debug('Flash Fire boost');
					return this.chainModify(1.5);
				}
			},
		},
	},
	healer: {
		inherit: true,
		onResidual(pokemon) {
			for (const allyActive of pokemon.adjacentAllies()) {
				if (allyActive.status && this.randomChance(1, 2)) {
					this.add('-activate', pokemon, 'ability: Healer');
					allyActive.cureStatus();
				}
			}
		},
	},
	megasol: {
		inherit: true,
		isNonstandard: null,
	},
	naturalcure: {
		inherit: true,
		onCheckShow: undefined, // no inherit
		onSwitchOut(pokemon) {
			if (!pokemon.status || pokemon.status === 'fnt') return;

			this.add('-curestatus', pokemon, pokemon.status, '[from] ability: Natural Cure', '[silent]');
			pokemon.clearStatus();
		},
	},
	piercingdrill: {
		inherit: true,
		isNonstandard: null,
	},
	regenerator: {
		inherit: true,
		onSwitchOut(pokemon) {
			if (pokemon.heal(pokemon.baseMaxhp / 3)) {
				this.add('-heal', pokemon, pokemon.getHealth, '[from] ability: Regenerator', '[silent]');
			}
		},
	},
	runaway: {
		inherit: true,
		onTrapPokemonPriority: -10,
		onTrapPokemon(pokemon) {
			pokemon.trapped = false;
		},
		onMaybeTrapPokemonPriority: -10,
		onMaybeTrapPokemon(pokemon) {
			pokemon.maybeTrapped = false;
		},
	},
	spicyspray: {
		inherit: true,
		isNonstandard: null,
	},
	stalwart: {
		inherit: true,
		onModifyMove(move) {
			// most of the implementation is in Battle#getTarget
			move.tracksTarget = move.target !== 'scripted';
			move.flags.bypasssub = 1;
		},
	},
	toxicboost: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if ((attacker.status === 'psn' || attacker.status === 'tox') && move.category === 'Physical') {
				return this.chainModify(2);
			}
		},
	},
	unseenfist: {
		inherit: true,
		onModifyMove: undefined, // no inherit
		onHitProtect(source, target, move) {
			if (move.flags['contact']) {
				target.getMoveHitData(move).bypassProtect = this.effect;
				return false;
			}
		},
	},
	wimpout: {
		inherit: true,
		onEmergencyExit(originalHp, target) {
			if (!target.hp || target.hp > target.maxhp / 2 || originalHp <= target.maxhp / 2) return;
			if (!this.canSwitch(target.side) || target.forceSwitchFlag || target.switchFlag) return;
			target.switchFlag = true;
			this.add('-activate', target, 'ability: Wimp Out');
		},
	},
};
