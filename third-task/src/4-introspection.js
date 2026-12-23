function introspection(object) {
  const result = [];

  for (const key of Object.keys(object)) {
    if (typeof object[key] === 'function') {
      result.push([key, object[key].length]);
    }
  }

  return result;
}

module.exports = { introspection };
