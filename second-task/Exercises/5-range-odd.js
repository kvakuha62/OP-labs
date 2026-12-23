function rangeOdd(start, end) {
  const result = [];

  for (let number = start; number <= end; number += 1) {
    if (number % 2 !== 0) {
      result.push(number);
    }
  }

  return result;
}

module.exports = { rangeOdd };
