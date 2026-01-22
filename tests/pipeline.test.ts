import { describe, it } from 'node:test';
import assert from 'node:assert';
import { pipe, compose } from '../src/pipeline';
import { map, filter, reduce, sort, take, skip, distinct, groupBy } from '../src/operators';

describe('pipe', () => {
  it('deve retornar o valor original se nenhuma função for fornecida', () => {
    const result = pipe(42);
    assert.strictEqual(result, 42);
  });

  it('deve aplicar uma função', () => {
    const result = pipe(
      5,
      (n: number) => n * 2
    );
    assert.strictEqual(result, 10);
  });

  it('deve aplicar múltiplas funções em sequência', () => {
    const result = pipe(
      5,
      (n: number) => n * 2,
      (n: number) => n + 3,
      (n: number) => n - 1
    );
    assert.strictEqual(result, 12);
  });

  it('deve manter tipos através do pipeline', () => {
    const result = pipe(
      'hello',
      (s: string) => s.toUpperCase(),
      (s: string) => s.length
    );
    assert.strictEqual(result, 5);
  });
});

describe('compose', () => {
  it('deve compor funções da direita para esquerda', () => {
    const fn = compose(
      (n: number) => n * 2,
      (n: number) => n + 3
    );
    const result = fn(5);
    assert.strictEqual(result, 16); // (5 + 3) * 2
  });
});

describe('operators', () => {
  describe('map', () => {
    it('deve transformar cada elemento', () => {
      const fn = map((n: number) => n * 2);
      const result = fn([1, 2, 3]);
      assert.deepStrictEqual(result, [2, 4, 6]);
    });
  });

  describe('filter', () => {
    it('deve filtrar elementos', () => {
      const fn = filter((n: number) => n % 2 === 0);
      const result = fn([1, 2, 3, 4, 5]);
      assert.deepStrictEqual(result, [2, 4]);
    });
  });

  describe('reduce', () => {
    it('deve reduzir array a um valor', () => {
      const fn = reduce((acc: number, n: number) => acc + n, 0);
      const result = fn([1, 2, 3, 4]);
      assert.strictEqual(result, 10);
    });
  });

  describe('sort', () => {
    it('deve ordenar array', () => {
      const fn = sort((a: number, b: number) => b - a);
      const result = fn([3, 1, 4, 2]);
      assert.deepStrictEqual(result, [4, 3, 2, 1]);
    });

    it('não deve modificar array original', () => {
      const arr = [3, 1, 4, 2];
      const fn = sort((a: number, b: number) => b - a);
      fn(arr);
      assert.deepStrictEqual(arr, [3, 1, 4, 2]);
    });
  });

  describe('take', () => {
    it('deve retornar primeiros N elementos', () => {
      const fn = take(3);
      const result = fn([1, 2, 3, 4, 5]);
      assert.deepStrictEqual(result, [1, 2, 3]);
    });
  });

  describe('skip', () => {
    it('deve pular primeiros N elementos', () => {
      const fn = skip(2);
      const result = fn([1, 2, 3, 4, 5]);
      assert.deepStrictEqual(result, [3, 4, 5]);
    });
  });

  describe('distinct', () => {
    it('deve remover duplicatas', () => {
      const fn = distinct<number>();
      const result = fn([1, 2, 2, 3, 3, 3, 4]);
      assert.deepStrictEqual(result, [1, 2, 3, 4]);
    });
  });

  describe('groupBy', () => {
    it('deve agrupar elementos por chave', () => {
      const fn = groupBy((n: number) => n % 2 === 0 ? 'even' : 'odd');
      const result = fn([1, 2, 3, 4, 5]);
      assert.deepStrictEqual(result.even, [2, 4]);
      assert.deepStrictEqual(result.odd, [1, 3, 5]);
    });
  });
});

describe('pipeline completo', () => {
  it('deve combinar múltiplos operadores', () => {
    const result = pipe(
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      filter((n: number) => n % 2 === 0),
      map((n: number) => n * 2),
      reduce((acc: number, n: number) => acc + n, 0)
    );
    assert.strictEqual(result, 60); // (2+4+6+8+10) * 2
  });
});

