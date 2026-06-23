const prompt = require('prompt-sync')({sigint: true})

let x = 3
let y = 2
let z = 1

x = y
y = z
z = z + x

console.log(`${x}`)
console.log(`${y}`)
console.log(`${z}`)