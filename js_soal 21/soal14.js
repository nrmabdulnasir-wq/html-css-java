const prompt = require('prompt-sync')({sigint: true}); 

const angka = Math.floor(Math.random() * 200) + 1;

console.log("Angka yang dihasilkan:", angka);

if (angka > 100) {
  console.log("Nilai kamu sempurna!");
} 