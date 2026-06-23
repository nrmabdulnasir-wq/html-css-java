const prompt = require('prompt-sync')({sigint: true})

let waktu = Number(prompt('Masukkan Waktu (Detik) : '))
let hari = parseInt( waktu / 86400)
let sisa1 = waktu % 86400
let jam = parseInt(sisa1 / 3600 )
let menit = parseInt(sisa1 / 60)
let detik = waktu % 60
console.log(` ${hari} Hari`)
console.log(` ${jam} jam`)
console.log(` ${menit} menit`)
console.log(` ${detik} detik`)