// mathUtils.js
//export
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;
// modules.js
//import
import { add, multiply } from "./mathUtils.js";

console.log(add(3, 4));      // 7
console.log(multiply(2, 5)); // 10
