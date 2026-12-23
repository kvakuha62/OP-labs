const assert = require('node:assert/strict');
const sums = require('../src/1-sum');
const { max } = require('../src/2-max');
const { ages } = require('../src/3-ages');

for (const sum of Object.values(sums)) {
  assert.equal(sum(1, 2, 3), 6);
  assert.equal(sum(0), 0);
  assert.equal(sum(), 0);
  assert.equal(sum(1, -1, 1), 1);
  assert.equal(sum(10, -1, -1, -1), 7);
}

assert.equal(max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), 9);
assert.equal(max([[-10, -2], [-7, -3]]), -2);

const people = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 }
};

assert.deepEqual(ages(people), {
  lenin: 54,
  mao: 83,
  gandhi: 79,
  hirohito: 88
});

console.log('Все локальные тесты пройдены успешно.');
