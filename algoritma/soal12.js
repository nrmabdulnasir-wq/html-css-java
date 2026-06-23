const prompt = require("prompt-sync")({sigint : true})

let bilangan = parseInt(prompt("bilangan = "))
console.log(`Bilangan yang dimasukkan adalah: ${bilangan}`);

console.log(`\n===Hasil===`)
if (bilangan > 0) {
    console.log("Hasil: Bilangan tersebut adalah POSITIF.");
} else if (bilangan < 0) {
    console.log("Hasil: Bilangan tersebut adalah NEGATIF.");
} else {
    console.log("Hasil: Bilangan tersebut adalah NOL.");
}