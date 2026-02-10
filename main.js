//faccio scegliere una parola
const parola = prompt("inserisci una parola");

//creo una funzione
function isPalindroma(testo)
//metto tolowercase in modo da non avere falsi positivi
{
testo = testo.toLowerCase();
//creo una variabile con tutte le proprietà ed i metodi per renderla utilizzabile
//split per fare calcolare le singole lettere considerando la parola array
//reverse lo uso per farla leggere al contrario
//ed uso join in questo modo per farla tornare una stringa
const inversa = testo.split("").reverse().join("");
return testo === inversa;
}

if (isPalindroma(parola)) {
    console.log("la parola è palindroma");
    
} else { 
    console.log("la parola non è palindroma");
    
}

