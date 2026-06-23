const prompt = require('prompt-sync')({sigint: true})

let jarak = Number(prompt('Inputan Jarak (cm) : '))
let Kilometer = parseInt(jarak / 100000)
let sisa = jarak  % 100000
let Meter = parseInt(sisa / 1000)
let Centimeter = jarak % 1000

console.log(`${Kilometer} Km`)
console.log(`${Meter} M`)
console.log(`${Centimeter} Cm`)