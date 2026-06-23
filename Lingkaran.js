//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari lingkaran: "));

// luas
let luas = Math.PI * r * r;

// keliling
let keliling = 2 * Math.PI * r;

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas lingkaran     : ${luas.toFixed(2)}
Keliling lingkaran : ${keliling.toFixed(2)}`
);