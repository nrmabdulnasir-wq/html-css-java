const prompt = require('prompt-sync')({sigint: true})

let nilai = parseInt(prompt("Masukkan Nilai: "))

if (nilai >= 80 && nilai <= 100) {
    console.log("A")
} else if (nilai >= 70 && nilai <= 80){
    console.log("B")
} else if (nilai >= 55 && nilai <= 70){
    console.log("C")
} else if (nilai >= 40 && nilai <= 55){
    console.log("D")
} else if (nilai >= 0 && nilai <= 40){
    console.log("E")
} else {
    console.log("Nilai Tidak Valid")
}