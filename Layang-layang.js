//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let d1 = Number(prompt("Masukkan diagonal 1: "));
let d2 = Number(prompt("Masukkan diagonal 2: "));
let s1 = Number(prompt("Masukkan sisi pertama: "));
let s2 = Number(prompt("Masukkan sisi kedua: "));

// luas
let luas = (1 / 2) * d1 * d2;

// keliling
let keliling = 2 * (s1 + s2);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas layang-layang     : ${luas.toFixed(2)}
Keliling layang-layang : ${keliling.toFixed(2)}`
);