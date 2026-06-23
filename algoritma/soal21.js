const prompt = require('prompt-sync')({sigint: true})

let waktu = Number(prompt('Masukkan Waktu (hari) : '))
let tahun = parseInt(waktu / 365)
let sisa = waktu % 365
let bulan = parseInt(sisa / 30)
let hari = waktu % 30

console.log(` ${tahun} Tahun`)
console.log(` ${bulan} Bulan`)
console.log(` ${hari} Hari`)