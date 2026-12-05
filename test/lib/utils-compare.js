'use strict';

const assert = require('assert').strict;
const { Utils } = require('../../dist/lib/utils');

describe('Utils.compare arrays', () => {
	for (const [shorter, longer] of [
		[[], [1]],
		[[1], [1, 2]],
		[['a'], ['a', 'b']],
		[[true], [true, false]],
		[[[1]], [[1], [2]]],
	]) {
		it(`should order ${JSON.stringify(shorter)} before its extension`, () => {
			assert(Utils.compare(shorter, longer) < 0);
			assert(Utils.compare(longer, shorter) > 0);
		});
	}

	it('should use differing elements before comparing lengths', () => {
		assert(Utils.compare([1, 9], [2]) < 0);
		assert(Utils.compare([2], [1, 9]) > 0);
		assert.equal(Utils.compare([1, ['a', true]], [1, ['a', true]]), 0);
	});

	it('should sort nested arrays and strict prefixes consistently', () => {
		const values = [[1, [2]], [1, []], [], [1], [0]];
		assert.deepEqual(Utils.sortBy(values), [[], [0], [1], [1, []], [1, [2]]]);
	});
});
