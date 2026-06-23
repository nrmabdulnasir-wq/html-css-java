//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari alas: "));
let t = Number(prompt("Masukkan tinggi: "));

let s = Math.sqrt((r * r) + (t * t)); // garis pelukis
let volume = (1 / 3) * Math.PI * r * r * t;
let luas = Math.PI * r * (r + s);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Garis pelukis        : ${s.toFixed(2)}
Volume kerucut       : ${volume.toFixed(2)}
Luas permukaan       : ${luas.toFixed(2)}`
);