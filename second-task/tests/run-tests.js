const assert = require('node:assert/strict');

const { name } = require('../Exercises/1-let');
assert.equal(typeof name, 'string');

const { birthYear } = require('../Exercises/2-const');
assert.equal(typeof birthYear, 'number');

const { hello } = require('../Exercises/3-hello');
assert.equal(hello('Vlad'), 'Hello, Vlad!');

const { range } = require('../Exercises/4-range');
assert.deepEqual(range(15, 30), Array.from({ length: 16 }, (_, i) => i + 15));

const { rangeOdd } = require('../Exercises/5-range-odd');
assert.deepEqual(rangeOdd(15, 30), [15, 17, 19, 21, 23, 25, 27, 29]);

const { average, square, cube, calculate } = require('../Exercises/6-calculate');
assert.equal(average(2, 6), 4);
assert.equal(square(4), 16);
assert.equal(cube(3), 27);
assert.deepEqual(calculate(), [0, 1, 6, 18, 40, 75, 126, 196, 288, 405]);

const { fn } = require('../Exercises/7-objects');
const objects = fn();
assert.equal(objects.objectByConst.name, 'Seneca');
assert.equal(objects.objectByLet.name, 'Seneca');

const { createUser } = require('../Exercises/8-create');
assert.deepEqual(createUser('Marcus Aurelius', 'Roma'), { name: 'Marcus Aurelius', city: 'Roma' });

const arrayContacts = require('../Exercises/9-array');
assert.equal(arrayContacts.findPhoneByName('Marcus Aurelius'), '+380445554433');

const hashContacts = require('../Exercises/a-hash');
assert.equal(hashContacts.findPhoneByName('Seneca'), '+380501112233');

console.log('Все локальные тесты пройдены успешно.');
