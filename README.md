# Pipeline Funcional

Sempre que precisava transformar dados através de várias etapas, acabava com código aninhado e difícil de ler. Funções chamando funções dentro de outras funções, tudo misturado. Queria uma forma mais limpa e declarativa de compor transformações, com a garantia de que os tipos estariam corretos em cada etapa.
Criei uma biblioteca para composição de funções com tipagem segura. Agora posso criar pipelines de transformação onde cada etapa é clara, os tipos são inferidos automaticamente e tudo é imutável. É uma forma de escrever código mais funcional e seguro em TypeScript.

## O Conceito Técnico

O projeto demonstra conceitos de programação funcional:

- **Composição de Funções**: Encadeamento de funções onde a saída de uma é entrada da próxima
- **Tipagem Segura**: TypeScript infere os tipos através de cada etapa do pipeline
- **Imutabilidade**: Dados nunca são modificados, sempre criamos novas versões
- **Generics Avançados**: Uso de generics para manter tipos através de transformações

## Como Usar

```typescript
import { pipe, map, filter, reduce } from './pipeline';

// Pipeline simples
const result = pipe(
  [1, 2, 3, 4, 5],
  filter(n => n % 2 === 0),
  map(n => n * 2),
  reduce((acc, n) => acc + n, 0)
);

// Pipeline com tipos inferidos
const processUsers = pipe(
  (users: User[]) => users,
  filter(user => user.active),
  map(user => ({ name: user.name, email: user.email })),
  sort((a, b) => a.name.localeCompare(b.name))
);
```

## Estrutura

- `pipeline.ts`: Implementação principal com pipe e operadores
- `operators.ts`: Operadores funcionais (map, filter, reduce, etc.)
- `types.ts`: Tipos auxiliares
- `examples/`: Exemplos práticos
- `tests/`: Testes unitários

## Testes

Incluí testes que validam a composição, inferência de tipos, imutabilidade e todos os operadores disponíveis.

