'use strict';

const assert = require('assert').strict;
const { ReadStream } = require('../../dist/lib/streams');

describe('ReadStream delimiter search', () => {
	it('should not match a delimiter extending beyond buffered data', async () => {
		const stream = new ReadStream('first<');
		stream.buf.write('END>', stream.bufEnd);
		assert.equal(await stream.indexOf('<END>'), -1);
		assert.equal(await stream.readDelimitedBy('<END>'), 'first<');
	});

	it('should wait for the complete delimiter across chunks', async () => {
		let readCalled = false;
		const stream = new ReadStream({
			read() {
				readCalled = true;
				setImmediate(() => {
					this.push('END>second');
					this.pushEnd();
				});
			},
		});
		stream.push('first<');
		stream.buf.write('END>', stream.bufEnd);
		assert.equal(await stream.readDelimitedBy('<END>'), 'first');
		assert.equal(readCalled, true);
		assert.equal(await stream.readAll(), 'second');
	});

	it('should return -1 for a missing delimiter after a partial read', async () => {
		const stream = new ReadStream('abc');
		stream.buf.fill(0, stream.bufEnd);
		assert.equal(await stream.read(1), 'a');
		assert.equal(await stream.indexOf('z'), -1);
	});

	it('should find delimiters relative to the unread data', async () => {
		const stream = new ReadStream('one::two::three');
		assert.equal(await stream.readDelimitedBy('::'), 'one');
		assert.equal(await stream.indexOf('::'), 3);
		assert.equal(await stream.readDelimitedBy('::'), 'two');
		assert.equal(await stream.readDelimitedBy('::'), 'three');
		assert.equal(await stream.readDelimitedBy('::'), null);
	});
});
