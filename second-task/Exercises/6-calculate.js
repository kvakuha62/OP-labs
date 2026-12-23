function average(a, b) {
  return (a + b) / 2;
}

function square(x) {
  return x ** 2;
}

function cube(x) {
  return x ** 3;
}

function calculate() {
  const result = [];

  for (let number = 0; number <= 9; number += 1) {
    result.push(average(square(number), cube(number)));
  }

  return result;
}

module.exports = { average, square, cube, calculate };
