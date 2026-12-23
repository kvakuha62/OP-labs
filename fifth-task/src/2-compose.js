'use strict';

const compose = (...fns) => {
  const handlers = [];

  const composed = (x) => {
    if (fns.length === 0) return x;

    const last = fns.length - 1;
    let result = x;

    try {
      for (let i = last; i >= 0; i -= 1) {
        result = fns[i](result);
      }

      return result;
    } catch (error) {
      for (const handler of handlers) {
        handler(error);
      }

      return null;
    }
  };

  composed.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
  };

  return composed;
};

module.exports = { compose };
