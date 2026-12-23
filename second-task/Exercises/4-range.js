function range(start, end) {
  const result = [];

  for (let number = start; number <= end; number += 1) {
    result.push(number);
  }

  return result;
}

module.exports = { range };
