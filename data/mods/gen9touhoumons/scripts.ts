export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	inherit: 'gen9',

	runAction(this: Battle, action: Action) {
		if (action.choice === 'runDynamax') {
			const pokemon = action.pokemon;
			pokemon.m.hasDynamaxed = true;
			// only allow Shinmyoumaru Sukuna to dmax
			if (pokemon.baseSpecies.baseSpecies !== 'Shinmyoumaru Sukuna') {
				pokemon.side.dynamaxUsed = true;
				if (pokemon.side.allySide) pokemon.side.allySide.dynamaxUsed = true;
				return false;
			}
		}
		return (Object.getPrototypeOf(this) as Battle).runAction.call(this, action);
	},

	pokemon: {
		hasAbility(ability: string | string[]) {
			if (this.ignoringAbility()) return false;
			if (Array.isArray(ability)) return ability.some(abil => this.hasAbility(abil));
			const abilityid = this.battle.toID(ability);
			return this.ability === abilityid || !!this.volatiles['ability:' + abilityid];
		},

		getDynamaxRequest(skipChecks?: boolean) {
			if (!skipChecks && !(this.hasAbility('growbigger') && !this.m.hasDynamaxed)) return;
			return (Object.getPrototypeOf(this) as Pokemon).getDynamaxRequest.call(this, skipChecks);
		},

		// functions for Shadow Shroud and Lunatic Torch
		effectiveWeather(sourceEffect?: Effect, message?: boolean) {
			if (!sourceEffect && this.battle.effect) sourceEffect = this.battle.effect;
			const weather = this.battle.field.effectiveWeather();
			if (this.battle.activePokemon?.hasAbility('megasol') && sourceEffect &&
				(sourceEffect.id === 'megasol' || sourceEffect.effectType === 'Move' || sourceEffect.effectType === 'Weather')) {
				if (weather !== 'sunnyday' && message) this.battle.add('-activate', this, 'ability: Mega Sol');
				return 'sunnyday' as ID;
			}
			switch (weather) {
			case 'sunnyday':
			case 'desolateland':
				if (this.hasAbility('shadowshroud') || this.hasItem('utilityumbrella')) return '';
				break;
			case 'raindance':
			case 'primordialsea':
				if (this.hasItem('utilityumbrella')) return '';
				break;
			}
			if (this.hasAbility('lunatictorch') && this.battle.activePokemon === this &&
				weather !== 'sunnyday' && this.battle.field.isTerrain('psychicterrain')) {
				return 'sunnyday' as ID;
			}
			return weather;
		},
	},

	side: {
		canDynamaxNow(): boolean {
			if (this.battle.gameType === 'multi' && this.battle.turn % 2 !== [1, 1, 0, 0][this.n]) return false;
			return this.active.some(pokemon => !!pokemon?.hp && pokemon.hasAbility('growbigger') && !pokemon.m.hasDynamaxed);
		},
	},

	actions: {
		// echo
		runMove(
			moveOrMoveName: Move | string, pokemon: Pokemon, targetLoc: number,
			options?: {
				sourceEffect?: Effect | null, zMove?: string, externalMove?: boolean,
				maxMove?: string, originalTarget?: Pokemon,
			}
		) {
			(Object.getPrototypeOf(this) as BattleActions).runMove.call(this, moveOrMoveName, pokemon, targetLoc, options);

			const move = this.battle.activeMove;
			if (!move || options?.externalMove || move.isExternal) return;
			if (!move.flags['sound']) return;
			const targetOf1stSound = this.battle.activeTarget;
			if (!targetOf1stSound) return;

			const sounders: Pokemon[] = [];
			for (const currentPoke of this.battle.getAllActive()) {
				if (pokemon === currentPoke) continue;
				if (currentPoke.hasAbility('echo') && !currentPoke.isSemiInvulnerable()) sounders.push(currentPoke);
			}
			sounders.sort(
				(a, b) => -(b.storedStats['spe'] - a.storedStats['spe']) || b.abilityState.effectOrder - a.abilityState.effectOrder
			);
			for (const sounder of sounders) {
				if (this.battle.resolveFaints()) break;
				if (sounder.fainted) continue;
				this.battle.add('-activate', sounder, 'ability: Echo');
				const sounderTarget = !targetOf1stSound.isAlly(sounder) && pokemon.isAlly(sounder) ?
					targetOf1stSound :
					pokemon;
				this.runMove(move.id, sounder, sounder.getLocOf(sounderTarget), {
					sourceEffect: this.dex.abilities.get('echo'), externalMove: true,
				});
			}
		},
	},
};
