// Chiedi un numero di 4 cifre all’utente
// e calcola la somma di tutte le cifre che compongono il numero.

const number_4 = Number(prompt('scrivi un numero di 4 crifre'))

// // console.log(number_4);

 let numeri_in_stringhe = number_4.toString()
// // console.log(numeri_in_stringhe);

// // console.log(numeri_in_stringhe.length);

 let somma = 0

 for (let i = 0; i < numeri_in_stringhe.length; i++) {
    const element = Number(numeri_in_stringhe[i]);
    somma += element
 }


console.log(somma);


// -------------------------------------
        //VARIANTE ESERCIZIO
/*
// //ce un modo piu semplice?

const number_4 = Number(prompt('scrivi un numero di 4 crifre'))


let somma = 0

for (let i = 0; i < 4; i++) {
    const element = number_4[i];
    somma += element
}

console.log(somma);
*/