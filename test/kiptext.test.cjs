const test = require('node:test');
const assert = require('node:assert/strict');
const { GET } = require('../.test-build/api/kiptext/route.js');

const request = query => GET(new Request('https://example.test/api/kiptext?' + query));

test('the endpoint rejects missing, ambiguous and out-of-range numbers', () => {
  for (const query of ['', 'number=', 'number=1&number=2', 'number=12abc', 'number=-1',
    'number=1e2', 'number=12.345', 'number=9999999999.01']) {
    assert.equal(request(query).status, 400, query);
  }
  assert.equal(request('number=9999999999').status, 200);
});

test('zero and decimal digits are read in the same order in both scripts', async () => {
  const body = await request('number=0.05').json();
  assert.deepEqual(body, { number: '0.05', lo: 'ສູນຈຸດສູນຫ້າ', origin: '໐.໐໕', oke: 'soun chut soun ha' });
});

test('tens and final ones are preserved across groups', async () => {
  const body = await request('number=1021000011').json();
  assert.equal(body.lo, 'ໜຶ່ງຕື້ຊາວເອັດລ້ານສິບເອັດ');
  assert.equal(body.oke, 'neung teu sao et lan sip et');
});

test('explicit decimal places survive a receipt round trip', async () => {
  for (const [number, origin, oke] of [
    ['1.20', '\u0ed1.\u0ed2\u0ed0', 'neung chut song soun'],
    ['0.00', '\u0ed0.\u0ed0\u0ed0', 'soun chut soun soun'],
    ['0021.5', '\u0ed0\u0ed0\u0ed2\u0ed1.\u0ed5', 'sao et chut ha soun'],
  ]) {
    const body = await request('number=' + number).json();
    assert.equal(body.number, number);
    assert.equal(body.origin, origin);
    assert.equal(body.oke, oke);
  }
});

test('callers of the formatter get the same validation as HTTP clients', () => {
  const { convertAmount } = require('../.test-build/kiptext.js');
  for (const input of ['', ' 21', '0x10', '1e2', '-0', '1.234', '9999999999.01', 21]) {
    assert.throws(() => convertAmount(input), RangeError, String(input));
  }
  assert.equal(convertAmount('9999999999.00').number, '9999999999.00');
});
