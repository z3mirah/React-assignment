// arrayMethods.js
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

const evens = numbers.filter(n => n % 2 === 0);
console.log("Even Numbers:", evens);

const sum = numbers.reduce((total, n) => total + n, 0);
console.log("Sum:", sum);

numbers.forEach(n => console.log("Number:", n));
