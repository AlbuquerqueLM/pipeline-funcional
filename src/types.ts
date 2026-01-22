/**
 * Tipo para uma função que transforma um valor.
 */
export type Transform<T, R> = (value: T) => R;

/**
 * Tipo para uma função que verifica uma condição.
 */
export type Predicate<T> = (value: T) => boolean;

/**
 * Tipo para uma função de redução (accumulator).
 */
export type Reducer<T, R> = (accumulator: R, current: T) => R;

/**
 * Tipo para uma função de comparação.
 */
export type Comparator<T> = (a: T, b: T) => number;

