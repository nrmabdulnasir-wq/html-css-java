//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let p = Number(prompt("Masukkan panjang: "));
let l = Number(prompt("Masukkan lebar: "));
let t = Number(prompt("Masukkan tinggi: "));

// volume
let volume = p * l * t;

// luas permukaan
let luas = 2 * (p * l + p * t + l * t);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Volume balok        : ${volume.toFixed(2)}
Luas permukaan      : ${luas.toFixed(2)}`
);