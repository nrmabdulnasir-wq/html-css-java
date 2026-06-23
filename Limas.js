//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let sisi = Number(prompt("Masukkan panjang sisi alas: "));
let tinggi = Number(prompt("Masukkan tinggi limas: "));

// luas alas
let luasAlas = sisi * sisi;

// garis pelukis (s)
let s = Math.sqrt((sisi / 2) ** 2 + tinggi ** 2);

// volume
let volume = (1 / 3) * luasAlas * tinggi;

// luas permukaan
let luas = luasAlas + (2 * sisi * s);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas alas          : ${luasAlas.toFixed(2)}
Garis pelukis       : ${s.toFixed(2)}
Volume limas        : ${volume.toFixed(2)}
Luas permukaan      : ${luas.toFixed(2)}`
);