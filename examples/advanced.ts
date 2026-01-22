import { pipe, map, filter, reduce, groupBy, flatMap, distinct } from '../src/index';

interface User {
  id: number;
  name: string;
  age: number;
  department: string;
  active: boolean;
}

const users: User[] = [
  { id: 1, name: 'Alice', age: 30, department: 'Engineering', active: true },
  { id: 2, name: 'Bob', age: 25, department: 'Engineering', active: true },
  { id: 3, name: 'Charlie', age: 35, department: 'Marketing', active: false },
  { id: 4, name: 'Diana', age: 28, department: 'Engineering', active: true },
  { id: 5, name: 'Eve', age: 32, department: 'Marketing', active: true },
  { id: 6, name: 'Frank', age: 40, department: 'Sales', active: true },
];

console.log('=== Exemplo Avançado: Processamento de Usuários ===\n');

// Exemplo 1: Média de idade por departamento (apenas ativos)
const avgAgeByDept = pipe(
  users,
  filter(user => user.active),
  groupBy(user => user.department),
  map(([dept, deptUsers]) => {
    const avgAge = deptUsers.reduce((sum, u) => sum + u.age, 0) / deptUsers.length;
    return { department: dept, averageAge: avgAge.toFixed(1), count: deptUsers.length };
  })
);

console.log('Média de idade por departamento (ativos):');
Object.entries(avgAgeByDept).forEach(([dept, data]) => {
  console.log(`  ${dept}: ${data.averageAge} anos (${data.count} usuários)`);
});

// Exemplo 2: Nomes únicos de departamentos
const uniqueDepartments = pipe(
  users,
  map(user => user.department),
  distinct()
);

console.log('\nDepartamentos únicos:', uniqueDepartments);

// Exemplo 3: Usuários agrupados por departamento
const usersByDept = pipe(
  users,
  filter(user => user.active),
  groupBy(user => user.department)
);

console.log('\nUsuários ativos por departamento:');
Object.entries(usersByDept).forEach(([dept, deptUsers]) => {
  console.log(`  ${dept}:`);
  deptUsers.forEach(user => {
    console.log(`    - ${user.name} (${user.age} anos)`);
  });
});

// Exemplo 4: Pipeline complexo com flatMap
const allSkills = [
  { userId: 1, skills: ['JavaScript', 'TypeScript'] },
  { userId: 2, skills: ['Python', 'Java'] },
  { userId: 3, skills: ['JavaScript', 'React'] },
];

const uniqueSkills = pipe(
  allSkills,
  flatMap(user => user.skills),
  distinct(),
  map(skill => skill.toLowerCase()),
  distinct()
);

console.log('\nTodas as skills únicas:', uniqueSkills);

