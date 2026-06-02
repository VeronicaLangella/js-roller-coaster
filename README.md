# Esercizio 
Un parco divertimenti richiede un'altezza minima di 140cm e almeno 14 anni per le montagne russe. Chiedi questi dati all'utente e stampa se può accedere alle montagne russe.

## Ragionamento 
- Leggi l'altezza e l'età scritti dall'utente
- SE l'altezza è pari o superiore a 140cm e l'età è pari o superiore a 14 anni
   - Stampa "Puoi accedere alle montagne russe"

## Codifica

```js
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

```