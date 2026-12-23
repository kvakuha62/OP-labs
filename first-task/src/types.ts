export type TypeCounter = Record<string, number>;

export function countTypes(values: unknown[]): TypeCounter {
  const result: TypeCounter = {
    number: 0,
    string: 0,
    boolean: 0
  };

  for (const key of Object.keys(result)) {
    delete result[key];
  }

  for (const value of values) {
    const type = typeof value;
    result[type] ??= 0;
    result[type] += 1;
  }

  return result;
}
