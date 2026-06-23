//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let s = Number(prompt("Masukkan panjang sisi kubus: "));

// volume
let volume = s * s * s;

// luas permukaan
let luas = 6 * s * s;

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Volume kubus       : ${volume.toFixed(2)}
Luas permukaan     : ${luas.toFixed(2)}`
);