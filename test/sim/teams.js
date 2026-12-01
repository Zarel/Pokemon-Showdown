'use strict';

const assert = require('assert').strict;
const { Teams } = require('../../dist/sim/teams');

describe('Teams', () => {
	for (const dynamaxLevel of [0, 5, 10]) {
		it(`should import Dynamax Level ${dynamaxLevel}`, () => {
			const team = Teams.import(`Pikachu\nDynamax Level: ${dynamaxLevel}\n- Thunderbolt`);
			assert.equal(team[0].dynamaxLevel, dynamaxLevel);
		});
	}

	for (const dynamaxLevel of [0, 5]) {
		it(`should preserve Dynamax Level ${dynamaxLevel} when exporting and importing`, () => {
			const team = [{ species: 'Pikachu', moves: ['Thunderbolt'], dynamaxLevel }];
			const imported = Teams.import(Teams.export(team));
			assert.equal(imported[0].dynamaxLevel, dynamaxLevel);
			assert.equal(Teams.unpack(Teams.pack(imported))[0].dynamaxLevel, dynamaxLevel);
		});
	}
});
