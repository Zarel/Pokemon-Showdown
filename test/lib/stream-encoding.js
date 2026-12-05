'use strict';

const assert = require('assert').strict;
const { ReadStream } = require('../../dist/lib/streams');

describe('ReadStream encodings', () => {
	for (const encoding of ['utf8', 'latin1', 'utf16le', 'hex', 'base64']) {
		it(`should push strings using ${encoding}`, async () => {
			const expected = Buffer.from('Pokémon');
			const stream = new ReadStream({ read() {} });
			stream.push(expected.toString(encoding), encoding);
			stream.pushEnd();
			assert.deepEqual(await stream.readBuffer(), expected);
		});
	}

	it('should use the configured encoding when pushing strings', async () => {
		const stream = new ReadStream({ buffer: 'Pokémon', encoding: 'utf16le' });
		assert.equal(await stream.readAll(), 'Pokémon');
	});

	it('should consume UTF-16 line endings completely', async () => {
		const stream = new ReadStream(Buffer.from('one\r\ntwo\nthree', 'utf16le'));
		assert.equal(await stream.readLine('utf16le'), 'one');
		assert.equal(await stream.readLine('utf16le'), 'two');
		assert.equal(await stream.readLine('utf16le'), 'three');
		assert.equal(await stream.readLine('utf16le'), null);
	});

	it('should consume Latin-1 delimiters without skipping the next byte', async () => {
		const stream = new ReadStream(Buffer.from('oneétwo', 'latin1'));
		assert.equal(await stream.readDelimitedBy('é', 'latin1'), 'one');
		assert.equal(await stream.readAll('latin1'), 'two');
	});
});
