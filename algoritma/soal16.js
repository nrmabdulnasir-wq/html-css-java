const prompt = require("prompt-sync")({sigint : true});

let angka = parseInt(prompt("masukan nomor bulan (1-12) : "));

console.log(`\n==== Hasil ====`)
if(angka === 1){
    console.log("JANUARI")
} else if (angka === 2){
    console.log("FEBRUARI")
} else if(angka === 3){
    console.log("MARET")
} else if(angka === 4){
    console.log("APRIL")
} else if(angka === 5){
    console.log("MEI")
} else if(angka === 6){
    console.log("JUNI")
} else if(angka === 7){
    console.log("JULI")
} else if(angka === 8){
    console.log("AGUSTUS")
} else if(angka === 9){
    console.log("SPTEMBER")
} else if(angka === 10){
    console.log("OKTOBER")
} else if(angka === 11){
    console.log("NOVEMBER")
} else if(angka === 12){
    console.log("DESEMBER")
} else{
    console.log("angka yang dimasukan bukan angka (1-12)")
}