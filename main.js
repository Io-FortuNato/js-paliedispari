const parola = prompt("inserisci una parola");

function isPalindroma(testo) {
testo = testo.toLowerCase();
const inversa = testo.split("").reverse().join("");
return testo === inversa;
}

if (isPalindroma(parola)) {
    console.log("la parola è palindroma");
    
} else { 
    console.log("la parola non è palindroma");
    
}