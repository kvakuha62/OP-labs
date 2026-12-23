import { inc } from './scalar';
import { countTypes } from './types';

const a = 5;
const b = inc(a);

console.dir({ a, b });

const obj = { n: 5 };
inc(obj);

console.dir(obj);

const values: unknown[] = [
  true,
  'hello',
  5,
  12,
  -200,
  false,
  false,
  'word'
];

console.dir(countTypes(values));
