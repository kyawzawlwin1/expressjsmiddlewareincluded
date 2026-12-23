const os = require("os");
const path = require("path");
const math = require("./math");

console.log(math.add(3, 3));

const { add, substract, multiply, divide } = require("./math");
console.log(add(3, 3));
console.log(substract(2, 4));
console.log(multiply(2, 6));
console.log(divide(1, 3));
