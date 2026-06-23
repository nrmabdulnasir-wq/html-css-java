// sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let panjang = Number(prompt("Masukkan panjang: "));
let lebar = Number(prompt("Masukkan lebar: "));

let luas = panjang * lebar;
let keliling = 2 * (panjang + lebar); 

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas persegi panjang     : ${luas.toFixed(2)}
Keliling persegi panjang : ${keliling.toFixed(2)}`
);