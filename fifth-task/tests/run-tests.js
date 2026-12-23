const assert = require('node:assert/strict');
const { pipe } = require('../src/1-pipe');
const { compose } = require('../src/2-compose');

const inc = (x) => x + 1;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

assert.equal(pipe(inc, twice, cube)(5), 1728);
assert.equal(pipe(inc, inc)(7), 9);
assert.throws(() => pipe(inc, 7, cube), Error);
assert.equal(pipe()(42), 42);

const rightToLeft = compose(cube, twice, inc);
assert.equal(rightToLeft(5), 1728);

let receivedError = null;
const safe = compose(
  (x) => x + 1,
  () => {
    throw new Error('test error');
  },
  (x) => x * 2
);
safe.on('error', (error) => {
  receivedError = error;
});

assert.equal(safe(5), null);
assert.equal(receivedError.message, 'test error');

const withoutHandler = compose(
  () => {
    throw new Error('silent error');
  }
);
assert.equal(withoutHandler(1), null);

console.log('Все локальные тесты пройдены успешно.');
