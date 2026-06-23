//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let sisi = Number(prompt('Masukkan sisi: '));
let luas = sisi ^ 2;
let keliling = 4 * sisi;

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas persegi        : ${luas.toFixed(2)}
Keliling persegi    : ${keliling.toFixed(2)}`
); 