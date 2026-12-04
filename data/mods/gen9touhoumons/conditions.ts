export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	raindance: {
		inherit: true,
		onWeatherModifyDamage(damage, source, target, move) {
			if (target.hasItem('utilityumbrella')) return;
			if (move.type === 'Water') {
				this.debug('rain water boost');
				return this.chainModify(1.5);
			}
			if (move.type === 'Fire' && !source?.hasAbility('hakkero')) {
				this.debug('rain fire suppress');
				return this.chainModify(0.5);
			}
		},
	},
	dynamax: {
		inherit: true,
		onResidual(pokemon) {
			pokemon.removeVolatile('dynamax');
			pokemon.m.hasDynamaxed = true;
		},
	},
	cirno: {
		name: 'Cirno',
		onBattleStart(pokemon) {
			if (pokemon.item !== 'summerbackdoor') return;
			const ct = this.dex.species.get('Cirno-Tanned');
			const species = pokemon.setSpecies(ct);
			if (!species) return; // should never happen
			pokemon.baseSpecies = ct;
			pokemon.details = pokemon.getUpdatedDetails();
			pokemon.setAbility(species.abilities['0'], null, null, true);
			pokemon.baseAbility = pokemon.ability;
		},
	},
};
