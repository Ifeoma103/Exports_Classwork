// IMPORT BOTH FILES HERE

//default import
const hello = require("./message")

//named import
const {Multiply, Divide} = require("./calculator")

hello()
console.log(Multiply(3, 6))
console.log(Divide(7, 5))