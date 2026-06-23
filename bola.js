//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari bola: "));

let luas = 4 * Math.PI * r * r;
let volume = (4 / 3) * Math.PI * r * r * r;

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas permukaan bola : ${luas.toFixed(2)}
Volume bola         : ${volume.toFixed(2)}`
);