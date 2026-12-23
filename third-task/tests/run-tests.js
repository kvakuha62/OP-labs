const assert = require('node:assert/strict');
const { random } = require('../src/1-random');
const { generateKey } = require('../src/2-generate-key');
const { ipToNumber } = require('../src/3-ip-to-number');
const { introspection } = require('../src/4-introspection');

for (let i = 0; i < 100; i += 1) {
  const value = random(15, 30);
  assert.ok(value >= 15 && value <= 30);
  assert.equal(Number.isInteger(value), true);
}

for (let i = 0; i < 100; i += 1) {
  const value = random(30);
  assert.ok(value >= 0 && value <= 30);
  assert.equal(Number.isInteger(value), true);
}

const characters = 'abcdef0123456789';
const key = generateKey(16, characters);
assert.equal(key.length, 16);
assert.equal([...key].every((character) => characters.includes(character)), true);

assert.equal(ipToNumber('127.0.0.1'), 2130706433);
assert.equal(ipToNumber('10.0.0.1'), 167772161);
assert.equal(ipToNumber('192.168.1.10'), -1062731510);
assert.equal(ipToNumber('165.225.133.150'), -1511946858);
assert.equal(ipToNumber('0.0.0.0'), 0);
assert.equal(ipToNumber('8.8.8.8'), 134744072);
assert.equal(ipToNumber(), 2130706433);

const object = {
  m1: (x) => [x],
  m2: function (x, y) {
    return [x, y];
  },
  m3(x, y, z) {
    return [x, y, z];
  },
  value: 42
};

assert.deepEqual(introspection(object), [
  ['m1', 1],
  ['m2', 2],
  ['m3', 3]
]);

console.log('Все локальные тесты пройдены успешно.');
