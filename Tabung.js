//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari alas: "));
let t = Number(prompt("Masukkan tinggi: "));

let volume = Math.PI * r * r * t;
let luas = 2 * Math.PI * r * (r + t);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Volume tabung       : ${volume.toFixed(2)}
Luas permukaan      : ${luas.toFixed(2)}`
);