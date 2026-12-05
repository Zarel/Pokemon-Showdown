'use strict';

const assert = require('./../../assert');
const common = require('./../../common');

let battle;

describe('Quick Claw', () => {
	afterEach(() => {
		battle.destroy();
	});

	describe('[Gen 4]', () => {
		it(`should order the previous turn's residuals using the next turn's activation`, () => {
			battle = common.gen(4).createBattle({ seed: [1, 2, 3, 3] }, [[
				{ species: 'Snorlax', level: 1, item: 'quickclaw', moves: ['toxic', 'growl'] },
			], [
				{ species: 'Mew', ability: 'noguard', moves: ['toxic', 'tackle'] },
			]]);

			const snorlax = battle.p1.active[0];
			const mew = battle.p2.active[0];
			assert.false(snorlax.quickClawRoll);
			battle.makeChoices();
			assert.logOrder(battle, [
				'|turn|1',
				`|-damage|p2a: Mew|${mew.getHealth().secret}|[from] psn`,
				`|-damage|p1a: Snorlax|${snorlax.getHealth().secret}|[from] psn`,
			]);

			assert.false(snorlax.quickClawRoll);
			battle.makeChoices();
			assert.logOrder(battle, [
				'|turn|2',
				`|-damage|p1a: Snorlax|${snorlax.getHealth().secret}|[from] psn`,
				`|-damage|p2a: Mew|${mew.getHealth().secret}|[from] psn`,
			]);

			assert(snorlax.quickClawRoll);
			battle.makeChoices('move growl', 'move tackle');
			assert.statStage(mew, 'atk', -1);
			assert.fainted(snorlax);
		});
	});

	describe('[Gen 3]', () => {
		it(`should affect move order but not switch order`, () => {
			battle = common.gen(3).createBattle({ forceRandomChance: true }, [[
				{ species: 'Snorlax', item: 'quickclaw', moves: ['splash'] },
				{ species: 'Blissey', moves: ['splash'] },
			], [
				{ species: 'Mewtwo', moves: ['splash'] },
				{ species: 'Mew', moves: ['splash'] },
			]]);
			battle.makeChoices();
			assert.logOrder(battle, [
				'|move|p1a: Snorlax|Splash',
				'|move|p2a: Mewtwo|Splash',
			]);
			battle.makeChoices('switch 2', 'switch 2');
			assert.logOrder(battle, [
				'|switch|p2a: Mew|',
				'|switch|p1a: Blissey|',
			]);
		});

		it(`causes Speed ties with every holder when activated`, () => {
			battle = common.gen(3).createBattle({ seed: [163, 106, 112, 542] }, [[
				{ species: 'snorlax', item: 'quickclaw', moves: ['spore'] },
			], [
				{ species: 'deoxys', item: 'quickclaw', moves: ['seismictoss'] },
			]]);

			const snorlax = battle.p1.active[0];
			const deoxys = battle.p2.active[0];
			battle.quickClawRoll = true;
			battle.makeChoices();
			assert.fullHP(snorlax); // Snorlax wins the tie
			assert.equal(snorlax.speed, deoxys.speed);
			battle.quickClawRoll = true;
			battle.makeChoices();
			assert.false.fullHP(snorlax); // Deoxys wakes up and wins the tie
			assert.equal(snorlax.speed, deoxys.speed);
		});
	});

	describe('[Gen 2]', () => {
		it(`shares its activation roll with every holder on any given turn`, () => {
			battle = common.gen(2).createBattle({ seed: [0, 0, 0, 6] }, [[
				{ species: 'snorlax', item: 'quickclaw', moves: ['sleeptalk'] },
			], [
				{ species: 'mewtwo', item: 'quickclaw', moves: ['sleeptalk'] },
			]]);

			const snorlax = battle.p1.active[0];
			const mewtwo = battle.p2.active[0];
			// Check the current roll before makeChoices prepares the next turn.
			for (const priority of [0.1, 0.1, 0]) {
				assert.equal(snorlax.getFractionalPriority(), priority);
				assert.equal(mewtwo.getFractionalPriority(), priority);
				battle.makeChoices();
			}
		});
	});
});
