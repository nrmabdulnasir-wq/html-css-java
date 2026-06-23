//sebelumnya instal dengan perintah : npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

let alas = Number(prompt("Masukkan alas segitiga: "));
let tinggiSegitiga = Number(prompt("Masukkan tinggi segitiga: "));
let tinggiPrisma = Number(prompt("Masukkan tinggi prisma: "));

let luasAlas = (1 / 2) * alas * tinggiSegitiga;

let sisiMiring = Math.sqrt((alas ** 2) + (tinggiSegitiga ** 2));

let kelilingAlas = alas + tinggiSegitiga + sisiMiring;

let volume = luasAlas * tinggiPrisma;

let luas = (2 * luasAlas) + (kelilingAlas * tinggiPrisma);

console.log("=================");
console.log("      HASIL      ");
console.log("-----------------");

console.log(
`Luas alas              : ${luasAlas.toFixed(2)}
Keliling alas          : ${kelilingAlas.toFixed(2)}
Volume prisma          : ${volume.toFixed(2)}
Luas permukaan         : ${luas.toFixed(2)}`
);