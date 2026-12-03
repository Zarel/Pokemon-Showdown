'use strict';

const assert = require('./../../assert');
const common = require('./../../common');

let battle;

describe('Critical hits', () => {
	afterEach(() => {
		battle.destroy();
	});

	it(`should not happen on self-hits`, () => {
		battle = common.createBattle({ forceRandomChance: true }, [[
			{ species: 'Zubat', moves: ['confuseray'] },
		], [
			{ species: 'Chansey', item: 'luckypunch', ability: 'superluck', moves: ['softboiled'] },
		]]);

		battle.makeChoices('move confuseray', 'move softboiled');
		assert.log(battle, '[from] confusion');
		assert.false.log(battle, '|-crit');
	});
});
