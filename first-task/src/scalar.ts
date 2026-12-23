export interface Num {
  n: number;
}

export function inc(n: number): number;
export function inc(num: Num): void;

export function inc(value: number | Num): number | void {
  if (typeof value === 'number') {
    return value + 1;
  }

  value.n += 1;
}
