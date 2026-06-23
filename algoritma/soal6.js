const prompt = require('prompt-sync')({sigint: true})

let angka = Number(prompt('Masukkan Angka : '))

if (angka < 0) {
    console.log('Negatif')
} else if (angka > 0) {
    console.log('Positif')
} else if (angka == 0) {
    console.log('Nol')
}