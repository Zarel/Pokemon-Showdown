'use strict';

const assert = require('../../assert');

let team;

describe('Team Validator', () => {
	it("should validate Necrozma formes correctly", () => {
		team = [
			{ species: 'necrozmadawnwings', ability: 'prismarmor', shiny: true, moves: ['moongeistbeam', 'metalclaw'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7anythinggoes');
	});

	it('should reject Ultra Necrozma where ambiguous', () => {
		team = [
			{ species: 'necrozmaultra', ability: 'neuroforce', moves: ['confusion'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7ubers');
	});

	it('should handle Deoxys formes in Gen 3', () => {
		team = [
			{ species: 'deoxys', ability: 'pressure', moves: ['wrap'], evs: { hp: 1 } },
			{ species: 'deoxys', ability: 'pressure', moves: ['wrap'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen3ubers');
		assert.legalTeam(team, 'gen3ubers@@@!speciesclause');

		team = [
			{ species: 'deoxysattack', ability: 'pressure', moves: ['wrap'], evs: { hp: 1 } },
			{ species: 'deoxysdefense', ability: 'pressure', moves: ['wrap'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen3ubers@@@!speciesclause');
		assert.legalTeam(team, 'gen3ubers@@@!speciesclause,+nonexistent');
	});

	it('should correctly validate USUM Rockruff', () => {
		team = [
			{ species: 'rockruff', ability: 'owntempo', moves: ['happyhour'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7anythinggoes');
		team = [
			{ species: 'rockruff', level: 9, ability: 'owntempo', moves: ['happyhour'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7anythinggoes');
		team = [
			{ species: 'rockruff', level: 9, ability: 'owntempo', moves: ['tackle'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7anythinggoes');
		team = [
			{ species: 'rockruff', level: 9, ability: 'steadfast', moves: ['happyhour'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7anythinggoes');

		team = [
			{ species: 'lycanrocdusk', ability: 'toughclaws', moves: ['happyhour'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7anythinggoes');
		team = [
			{ species: 'lycanroc', ability: 'steadfast', moves: ['happyhour'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7anythinggoes');
	});

	it('should reject USUM Togedemaru-Totem in Sun/Moon formats', () => {
		team = [
			{ species: 'togedemaru', ability: 'sturdy', moves: ['zingzap'], evs: { hp: 1 } },
			{ species: 'arcanine', ability: 'intimidate', moves: ['flamethrower'], evs: { hp: 1 } },
			{ species: 'garchomp', ability: 'roughskin', moves: ['earthquake'], evs: { hp: 1 } },
			{ species: 'tapukoko', ability: 'electricsurge', moves: ['thunderbolt'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7vgc2017');

		team[0].species = 'togedemarutotem';
		assert.false.legalTeam(team, 'gen7vgc2017');
		assert.legalTeam(team, 'gen7vgc2019');

		assert.equal(Dex.mod('gen7sm').species.get('togedemarutotem').isNonstandard, 'Future');
		assert.equal(Dex.mod('gen7').species.get('togedemarutotem').isNonstandard, null);

		team = [
			{ species: 'togedemarutotem', ability: 'sturdy', moves: ['zingzap'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7anythinggoes@@@Old Alola Pokedex');
	});

	it('should reject Pokemon that cannot obtain moves in a particular forme', () => {
		team = [
			{ species: 'toxtricity', ability: 'punkrock', moves: ['venomdrench, magneticflux'], evs: { hp: 1 } },
			{ species: 'toxtricity-low-key', ability: 'punkrock', moves: ['venoshock, shiftgear'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen8anythinggoes');

		team = [
			{ species: 'rotom-wash', ability: 'levitate', moves: ['overheat'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen8anythinggoes');

		team = [
			{ species: 'kyurem-black', ability: 'teravolt', moves: ['glaciate'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen8anythinggoes');

		// Scary Face is a TM in Gen 8, so use Gen 7 to test
		team = [
			{ species: 'kyurem-white', ability: 'turboblaze', moves: ['scaryface'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen7anythinggoes');

		// Hoopa's Hyperspace moves are form-specific in Generation 9
		team = [
			{ species: 'hoopa-confined', ability: 'magician', moves: ['hyperspacefury'], evs: { hp: 1 } },
			{ species: 'hoopa-unbound', ability: 'magician', moves: ['hyperspacehole'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen9anythinggoes');

		team = [
			{ species: 'hoopa-confined', ability: 'magician', moves: ['hyperspacefury'], evs: { hp: 1 } },
			{ species: 'hoopa-unbound', ability: 'magician', moves: ['hyperspacehole'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen7anythinggoes');
	});

	it('should tier Zacian and Zamazenta formes separately', () => {
		team = [
			{ species: 'zamazenta-crowned', ability: 'dauntlessshield', item: 'rustedshield', moves: ['howl'], evs: { hp: 1 } },
		];
		assert.false.legalTeam(team, 'gen9ou');

		team = [
			{ species: 'zamazenta', ability: 'dauntlessshield', item: 'lifeorb', moves: ['howl'], evs: { hp: 1 } },
		];
		assert.legalTeam(team, 'gen9ou');
	});

	it('should validate Unown formes in Gen 2 based on DVs', () => {
		team = [
			{ species: 'unowng', moves: ['hiddenpower'], ivs: { hp: 12, atk: 20, def: 18, spa: 28, spd: 28, spe: 2 } },
		];
		assert.legalTeam(team, 'gen2ou');

		team = [
			{ species: 'unown', moves: ['hiddenpower'], ivs: { hp: 0, atk: 4, def: 4, spa: 4, spd: 4, spe: 4 } },
		];
		assert.false.legalTeam(team, 'gen2ou');
	});
});
