function sumFor(...args) {
  let result = 0;
  for (let i = 0; i < args.length; i += 1) result += args[i];
  return result;
}

function sumForOf(...args) {
  let result = 0;
  for (const arg of args) result += arg;
  return result;
}

function sumWhile(...args) {
  let result = 0;
  let i = 0;
  while (i < args.length) {
    result += args[i];
    i += 1;
  }
  return result;
}

function sumDoWhile(...args) {
  let result = 0;
  let i = 0;
  do {
    if (i >= args.length) break;
    result += args[i];
    i += 1;
  } while (i < args.length);
  return result;
}

function sumReduce(...args) {
  return args.reduce((result, arg) => result + arg, 0);
}

module.exports = { sumFor, sumForOf, sumWhile, sumDoWhile, sumReduce };
