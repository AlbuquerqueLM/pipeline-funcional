/**
 * Cria um pipeline funcional aplicando funções em sequência.
 * Cada função recebe o resultado da anterior.
 * 
 * @param value - Valor inicial
 * @param fns - Funções a serem aplicadas em sequência
 * @returns Resultado final após aplicar todas as funções
 * 
 * @example
 * ```typescript
 * const result = pipe(
 *   10,
 *   (n: number) => n * 2,
 *   (n: number) => n + 5
 * ); // result = 25
 * ```
 */
export function pipe<T>(value: T): T;
export function pipe<T, A>(value: T, fn1: (value: T) => A): A;
export function pipe<T, A, B>(value: T, fn1: (value: T) => A, fn2: (value: A) => B): B;
export function pipe<T, A, B, C>(
  value: T,
  fn1: (value: T) => A,
  fn2: (value: A) => B,
  fn3: (value: B) => C
): C;
export function pipe<T, A, B, C, D>(
  value: T,
  fn1: (value: T) => A,
  fn2: (value: A) => B,
  fn3: (value: B) => C,
  fn4: (value: C) => D
): D;
export function pipe<T, A, B, C, D, E>(
  value: T,
  fn1: (value: T) => A,
  fn2: (value: A) => B,
  fn3: (value: B) => C,
  fn4: (value: C) => D,
  fn5: (value: D) => E
): E;
export function pipe<T, A, B, C, D, E, F>(
  value: T,
  fn1: (value: T) => A,
  fn2: (value: A) => B,
  fn3: (value: B) => C,
  fn4: (value: C) => D,
  fn5: (value: D) => E,
  fn6: (value: E) => F
): F;
export function pipe(value: any, ...fns: Array<(value: any) => any>): any {
  return fns.reduce((acc, fn) => fn(acc), value);
}

/**
 * Cria uma função composta que aplica múltiplas funções em sequência.
 * Útil quando você quer criar uma função reutilizável.
 * 
 * @param fns - Funções a serem compostas
 * @returns Função composta
 * 
 * @example
 * ```typescript
 * const process = compose(
 *   (n: number) => n * 2,
 *   (n: number) => n + 5
 * );
 * const result = process(10); // 25
 * ```
 */
export function compose<T>(fn: (value: T) => T): (value: T) => T;
export function compose<T, A>(fn1: (value: A) => T, fn2: (value: T) => A): (value: T) => T;
export function compose<T, A, B>(
  fn1: (value: B) => T,
  fn2: (value: A) => B,
  fn3: (value: T) => A
): (value: T) => T;
export function compose(...fns: Array<(value: any) => any>): (value: any) => any {
  return (value: any) => fns.reduceRight((acc, fn) => fn(acc), value);
}

