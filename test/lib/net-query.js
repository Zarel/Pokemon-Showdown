'use strict';

const assert = require('assert').strict;
const http = require('http');
const { Net } = require('../../dist/lib/net');

describe('Net query encoding', () => {
	let server;
	let url;

	before(async () => {
		server = http.createServer(async (request, response) => {
			let body = '';
			for await (const chunk of request) body += chunk;
			const params = request.method === 'POST' ?
				new URLSearchParams(body) : new URL(request.url, 'http://localhost').searchParams;
			response.end(JSON.stringify([...params]));
		});
		await new Promise((resolve, reject) => {
			server.once('error', reject);
			server.listen(0, '127.0.0.1', resolve);
		});
		url = `http://127.0.0.1:${server.address().port}/`;
	});

	after(async () => {
		await new Promise(resolve => {
			server.close(resolve);
		});
	});

	const data = { 'a&b=c+d#e%f': 'value&=+#%', 'Pokémon name': 'Farfetch’d', count: 2 };
	const expected = Object.entries(data).map(([key, value]) => [key, String(value)]);

	it('should preserve query parameter names and values in GET requests', async () => {
		assert.deepEqual(JSON.parse(await Net(url).get({ query: data })), expected);
	});

	it('should preserve form field names and values in POST requests', async () => {
		assert.deepEqual(JSON.parse(await Net(url).post({}, data)), expected);
	});

	it('should preserve ordinary parameter names', async () => {
		assert.deepEqual(JSON.parse(await Net(url).get({ query: { name: 'Pikachu', count: 2 } })), [
			['name', 'Pikachu'], ['count', '2'],
		]);
	});
});
