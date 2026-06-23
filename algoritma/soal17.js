const prompt = require("prompt-sync")({sigint : true});

let waktu = prompt("Masukkan jam (hh:mm:ss): ");

let bagian = waktu.split(":");
let jam = parseInt(bagian[0]);
let menit = parseInt(bagian[1]);
let detik = parseInt(bagian[2]);

detik++;

if (detik === 60) {
  detik = 0;
  menit++;
}

if (menit === 60) {
  menit = 0;
  jam++;
}

if (jam === 24) {
  jam = 0;
}

jam = jam.toString().padStart(2, "0");
menit = menit.toString().padStart(2, "0");
detik = detik.toString().padStart(2, "0");

console.log("Jam baru:", jam + ":" + menit + ":" + detik);