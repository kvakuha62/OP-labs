const assert = require('node:assert/strict');
const { iterate } = require('../src/1-callback');
const { store } = require('../src/2-closure');
const { contract } = require('../src/3-wrapper');

const object = { a: 1, b: 2, c: 3 };
const entries = [];
iterate(object, (key, value, receivedObject) => {
  entries.push([key, value]);
  assert.strictEqual(receivedObject, object);
});
assert.deepEqual(entries, [['a', 1], ['b', 2], ['c', 3]]);

const read = store(5);
assert.equal(read(), 5);
const readObject = store({ value: 10 });
assert.deepEqual(readObject(), { value: 10 });

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
assert.equal(addNumbers(2, 3), 5);
assert.throws(() => addNumbers('2', 3), TypeError);
assert.throws(() => addNumbers(2, '3'), TypeError);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
assert.equal(concatStrings('Hello ', 'world!'), 'Hello world!');
assert.throws(() => concatStrings('Hello ', 7), TypeError);

const wrongResult = contract(() => '5', Number, Number);
assert.throws(() => wrongResult(1), TypeError);

console.log('Все локальные тесты пройдены успешно.');
