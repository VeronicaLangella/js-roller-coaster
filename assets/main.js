console.log("file js caricato");

// DICHIARAZIONE
const height = prompt("Qual è la tua altezza?");
const age = prompt("Qual è la tua età?");
let message;

//LOGICA
if (height >= 140 && age >= 14) {

    message = "puoi accedere alle montagne russe";
}

else {

    message = "Non puoi accedere alle montagne russe";
}

//OUTPUT
console.log(message);



