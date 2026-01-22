import { pipe, map, filter, reduce, sort, take } from '../src/index';

console.log('=== Exemplo: Pipeline Funcional Básico ===\n');

// Exemplo 1: Processar números
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result1 = pipe(
  numbers,
  filter(n => n % 2 === 0),      // Filtrar pares
  map(n => n * 2),                // Multiplicar por 2
  reduce((acc, n) => acc + n, 0)  // Somar tudo
);

console.log('Números pares * 2, somados:', result1);

// Exemplo 2: Top 3 maiores números
const result2 = pipe(
  numbers,
  sort((a, b) => b - a),  // Ordenar decrescente
  take(3)                  // Pegar os 3 primeiros
);

console.log('Top 3 maiores:', result2);

// Exemplo 3: Pipeline com strings
const words = ['banana', 'apple', 'cherry', 'date', 'elderberry'];

const result3 = pipe(
  words,
  filter(word => word.length > 5),  // Filtrar palavras com mais de 5 letras
  map(word => word.toUpperCase()),   // Converter para maiúsculas
  sort((a, b) => a.localeCompare(b)) // Ordenar alfabeticamente
);

console.log('Palavras > 5 letras, maiúsculas, ordenadas:', result3);

