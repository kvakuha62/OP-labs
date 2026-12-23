const assert = require('node:assert/strict');
const { removeElement } = require('../src/1-remove');
const { removeElements } = require('../src/2-elements');
const { unique } = require('../src/3-unique');
const { difference } = require('../src/4-difference');

const first = [1, 2, 3, 4, 5, 6, 7];
removeElement(first, 5);
assert.deepEqual(first, [1, 2, 3, 4, 6, 7]);
removeElement(first, 100);
assert.deepEqual(first, [1, 2, 3, 4, 6, 7]);

const second = [1, 2, 3, 4, 5, 6, 7];
removeElements(second, 5, 1, 6);
assert.deepEqual(second, [2, 3, 4, 7]);

const cities = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElement(cities, 'Lima');
removeElement(cities, 'Berlin');
assert.deepEqual(cities, ['Kiev', 'Beijing', 'Saratov']);

const numbers = [2, 1, 1, 3, 2];
const uniqueNumbers = unique(numbers);
assert.deepEqual(uniqueNumbers, [2, 1, 3]);
assert.deepEqual(numbers, [2, 1, 1, 3, 2]);
assert.notStrictEqual(uniqueNumbers, numbers);
assert.deepEqual(unique(['top', 'bottom', 'top', 'left']), ['top', 'bottom', 'left']);

assert.deepEqual(
  difference([7, -2, 10, 5, 0], [0, 10]),
  [7, -2, 5],
);
assert.deepEqual(
  difference(['Beijing', 'Kiev'], ['Kiev', 'London', 'Baghdad']),
  ['Beijing'],
);

console.log('Все локальные тесты пройдены успешно.');
