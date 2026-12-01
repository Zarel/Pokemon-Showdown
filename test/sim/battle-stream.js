'use strict';

const assert = require('assert').strict;
const { BattleTextStream } = require('../../dist/sim/battle-stream');
const { Teams } = require('../../dist/sim/teams');

describe('BattleTextStream', () => {
	it('should end an empty stream', async () => {
		const stream = new BattleTextStream({});
		await stream.writeEnd();
		assert.equal(await stream.readAll(), '');
	});

	for (const trailingNewline of [false, true]) {
		for (const splitLastLine of [false, true]) {
			it(`should finish a battle with trailingNewline=${trailingNewline}, splitLastLine=${splitLastLine}`, async () => {
				const stream = new BattleTextStream({});
				const team = Teams.pack([{ species: 'Magikarp', ability: 'swiftswim', moves: ['splash'] }]);
				const input = [
					`>start {"formatid":"gen9customgame","seed":[1,2,3,4]}`,
					`>player p1 ${JSON.stringify({ name: 'Alice', team })}`,
					`>player p2 ${JSON.stringify({ name: 'Bob', team })}`,
					'>forcewin p1',
				].join('\n') + (trailingNewline ? '\n' : '');
				if (splitLastLine) {
					await stream.write(input.slice(0, -3));
					await stream.write(input.slice(-3));
				} else {
					await stream.write(input);
				}
				await stream.writeEnd();
				const output = await stream.readAll();
				assert.equal(output.split('|win|Alice').length - 1, 1);
				assert(output.includes('"winner":"Alice"'));
			});
		}
	}
});
