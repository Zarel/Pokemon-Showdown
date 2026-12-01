'use strict';

const assert = require('assert').strict;
const common = require('../../common');
const { RandomPlayerAI } = require('../../../dist/sim/tools/random-player-ai');

describe('RandomPlayerAI', () => {
	let battle;
	afterEach(() => battle.destroy());

	for (const mega of [0, 1]) {
		it(`should ${mega ? '' : 'not '}Terastallize when the change probability is ${mega}`, () => {
			battle = common.createBattle([
				[{ species: 'Pikachu', ability: 'static', teraType: 'Water', moves: ['splash'] }],
				[{ species: 'Magikarp', ability: 'swiftswim', moves: ['splash'] }],
			]);
			let choice;
			const ai = new RandomPlayerAI({ write: value => { choice = value; } }, { mega, seed: [1, 2, 3, 4] });
			ai.receiveRequest(battle.p1.activeRequest);
			assert.equal(choice, `move 1${mega ? ' terastallize' : ''}`);
			battle.makeChoices(choice, 'move 1');
			assert.equal(battle.p1.active[0].terastallized, mega ? 'Water' : undefined);
			if (mega) {
				ai.receiveRequest(battle.p1.activeRequest);
				assert.equal(choice, 'move 1');
			}
		});
	}
});
