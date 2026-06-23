// sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let d1 = Number(prompt("Masukkan diagonal 1: "));
let d2 = Number(prompt("Masukkan diagonal 2: "));
let s  = Number(prompt("Masukkan sisi: "));

let luas = 0.5 * d1 * d2;
let keliling = 4 * s;

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas belah ketupat     : ${luas.toFixed(2)}
Keliling belah ketupat : ${keliling.toFixed(2)}`
);