import type { Transform, Predicate, Reducer, Comparator } from './types';

/**
 * Aplica uma função de transformação a cada elemento de um array.
 */
export function map<T, R>(fn: Transform<T, R>) {
  return (arr: T[]): R[] => {
    return arr.map(fn);
  };
}

/**
 * Filtra elementos de um array baseado em uma condição.
 */
export function filter<T>(fn: Predicate<T>) {
  return (arr: T[]): T[] => {
    return arr.filter(fn);
  };
}

/**
 * Reduz um array a um único valor.
 */
export function reduce<T, R>(fn: Reducer<T, R>, initial: R) {
  return (arr: T[]): R => {
    return arr.reduce(fn, initial);
  };
}

/**
 * Ordena um array usando uma função de comparação.
 */
export function sort<T>(comparator: Comparator<T>) {
  return (arr: T[]): T[] => {
    return [...arr].sort(comparator);
  };
}

/**
 * Limita o número de elementos retornados.
 */
export function take<T>(count: number) {
  return (arr: T[]): T[] => {
    return arr.slice(0, count);
  };
}

/**
 * Pula os primeiros N elementos.
 */
export function skip<T>(count: number) {
  return (arr: T[]): T[] => {
    return arr.slice(count);
  };
}

/**
 * Remove elementos duplicados de um array.
 */
export function distinct<T>() {
  return (arr: T[]): T[] => {
    return Array.from(new Set(arr));
  };
}

/**
 * Achata um array de arrays em um único array.
 */
export function flatten<T>() {
  return (arr: T[][]): T[] => {
    return arr.flat();
  };
}

/**
 * Agrupa elementos de um array por uma chave.
 */
export function groupBy<T, K extends string | number | symbol>(
  keyFn: Transform<T, K>
) {
  return (arr: T[]): Record<K, T[]> => {
    return arr.reduce((acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(item);
      return acc;
    }, {} as Record<K, T[]>);
  };
}

/**
 * Aplica uma função a cada elemento e retorna um array de arrays, depois achata.
 */
export function flatMap<T, R>(fn: Transform<T, R[]>) {
  return (arr: T[]): R[] => {
    return arr.flatMap(fn);
  };
}

