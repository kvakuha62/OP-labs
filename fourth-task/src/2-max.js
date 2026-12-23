function max(matrix) {
  let result = -Infinity;

  for (const row of matrix) {
    for (const value of row) {
      if (value > result) result = value;
    }
  }

  return result;
}

module.exports = { max };
