'use strict';

const assert = require('assert').strict;
const { Teams } = require('../../dist/sim/teams');

describe('Team import surrounding whitespace', () => {
	const team = Teams.import('Sparky (Pikachu) @ Light Ball\nAbility: Static\n- Thunderbolt');
	for (const [format, input] of [
		['JSON', JSON.stringify(team)],
		['packed', Teams.pack(team)],
		['exported', Teams.export(team)],
	]) {
		for (const whitespace of [' ', '\n', '\r\n', '\t\r\n ']) {
			it(`should import ${format} with surrounding ${JSON.stringify(whitespace)}`, () => {
				assert.deepEqual(Teams.import(whitespace + input + whitespace), Teams.import(input));
			});
		}
	}

	it('should continue to import empty input as an empty team', () => {
		assert.deepEqual(Teams.import(' \t\r\n '), []);
	});
});
