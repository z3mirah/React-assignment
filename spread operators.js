// spreadOperators.js
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = [...arr1, ...arr2];
console.log(combined);

const person1 = { name: "Ngozi", age: 22 };
const person2 = { ...person1, country: "Nigeria" };
console.log(person2);
