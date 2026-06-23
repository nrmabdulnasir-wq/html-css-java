const prompt = require("prompt-sync")({ sigint: true });


while (true) {
    const input = prompt("Masukkan nomor: ");
    if (input === "78821") {
        console.log("You are authenticated");
        break;
    } else {
        console.log("access denied");
    }
}